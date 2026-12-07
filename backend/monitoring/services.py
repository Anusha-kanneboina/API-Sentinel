
import time
import logging
import requests

from django.conf import settings
from django.core.mail import send_mail

from .models import MonitoredAPI, APICheckResult


logger = logging.getLogger(__name__)


def send_api_notification(monitored_api, result, notification_type):

    owner_email = monitored_api.company.owner.email

    if not owner_email:
        logger.warning(
            "No email address found for company owner: %s",
            monitored_api.company.name
        )
        return

    if notification_type == "failure":
        subject = f"API Sentinel Alert: {monitored_api.name} is DOWN"

        message = (
            f"Hello,\n\n"
            f"Your monitored API is currently DOWN.\n\n"
            f"API Name: {monitored_api.name}\n"
            f"Endpoint: {monitored_api.endpoint_url}\n"
            f"Expected Status Code: {monitored_api.expected_status_code}\n"
            f"Actual Status Code: {result.status_code}\n"
            f"Error: {result.error_message or 'Unexpected status code'}\n\n"
            f"API Sentinel will continue monitoring your API.\n"
        )

    else:
        subject = f"API Sentinel Recovery: {monitored_api.name} is UP"

        message = (
            f"Hello,\n\n"
            f"Good news! Your monitored API is working again.\n\n"
            f"API Name: {monitored_api.name}\n"
            f"Endpoint: {monitored_api.endpoint_url}\n"
            f"Status Code: {result.status_code}\n"
            f"Response Time: {result.response_time_ms} ms\n\n"
            f"API Sentinel monitoring is continuing.\n"
        )

    try:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[owner_email],
            fail_silently=False
        )

        logger.info(
            "%s notification sent to %s",
            notification_type,
            owner_email
        )

    except Exception:
        logger.exception("Failed to send API notification email.")


def check_api_health(monitored_api):

    previous_result = monitored_api.check_results.order_by(
        '-checked_at'
    ).first()

    start_time = time.time()

    status_code = None
    response_time_ms = None
    error_message = None
    is_successful = False

    try:
        response = requests.request(
            method=monitored_api.method,
            url=monitored_api.endpoint_url,
            timeout=10
        )

        end_time = time.time()

        response_time_ms = round(
            (end_time - start_time) * 1000,
            2
        )

        status_code = response.status_code

        is_successful = (
            status_code == monitored_api.expected_status_code
        )

    except requests.exceptions.Timeout:
        error_message = "API request timed out."

    except requests.exceptions.ConnectionError:
        error_message = "Unable to connect to the API server."

    except requests.exceptions.RequestException as error:
        error_message = str(error)

    except Exception as error:
        error_message = str(error)

    result = APICheckResult.objects.create(
        monitored_api=monitored_api,
        status_code=status_code,
        response_time_ms=response_time_ms,
        is_successful=is_successful,
        error_message=error_message
    )

    # Send failure email when API changes from working to failing.
    # Also alert if the very first check fails.
    if not is_successful and (
        previous_result is None or previous_result.is_successful
    ):
        send_api_notification(
            monitored_api,
            result,
            "failure"
        )

    # Send recovery email when API changes from failing to working.
    elif is_successful and (
        previous_result is not None
        and not previous_result.is_successful
    ):
        send_api_notification(
            monitored_api,
            result,
            "recovery"
        )

    return result
