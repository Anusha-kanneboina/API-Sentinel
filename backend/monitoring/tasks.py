
from celery import shared_task
from django.utils import timezone
from datetime import timedelta

from .models import MonitoredAPI
from .services import check_api_health


@shared_task
def check_all_apis():
    """
    Check only active APIs whose monitoring interval is due.
    """

    monitored_apis = MonitoredAPI.objects.filter(is_active=True)

    total_checked = 0
    current_time = timezone.now()

    for monitored_api in monitored_apis:

        last_check = monitored_api.check_results.order_by(
            '-checked_at'
        ).first()

        # If API has never been checked, check it immediately.
        if last_check is None:
            check_api_health(monitored_api)
            total_checked += 1
            continue

        next_check_time = last_check.checked_at + timedelta(
            seconds=monitored_api.interval_seconds
        )

        # Check API only when its interval has elapsed.
        if current_time >= next_check_time:
            check_api_health(monitored_api)
            total_checked += 1

    return f"Successfully checked {total_checked} APIs."
