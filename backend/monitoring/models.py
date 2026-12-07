
from django.db import models
from organizations.models import Company


class MonitoredAPI(models.Model):

    METHOD_CHOICES = [
        ('GET', 'GET'),
        ('POST', 'POST'),
        ('PUT', 'PUT'),
        ('PATCH', 'PATCH'),
        ('DELETE', 'DELETE'),
    ]

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name='monitored_apis'
    )

    name = models.CharField(max_length=255)
    endpoint_url = models.URLField()

    method = models.CharField(
        max_length=10,
        choices=METHOD_CHOICES,
        default='GET'
    )

    expected_status_code = models.PositiveSmallIntegerField(default=200)
    interval_seconds = models.PositiveIntegerField(default=300)
    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class APICheckResult(models.Model):

    monitored_api = models.ForeignKey(
        MonitoredAPI,
        on_delete=models.CASCADE,
        related_name='check_results'
    )

    status_code = models.PositiveSmallIntegerField(
        null=True,
        blank=True
    )

    response_time_ms = models.FloatField(
        null=True,
        blank=True
    )

    is_successful = models.BooleanField(default=False)

    error_message = models.TextField(
        null=True,
        blank=True
    )

    checked_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.monitored_api.name} - {self.checked_at}"
