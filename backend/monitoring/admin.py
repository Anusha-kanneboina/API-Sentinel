from django.contrib import admin
from .models import MonitoredAPI, APICheckResult


@admin.register(MonitoredAPI)
class MonitoredAPIAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'name',
        'company',
        'method',
        'expected_status_code',
        'is_active',
    )


@admin.register(APICheckResult)
class APICheckResultAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'monitored_api',
        'status_code',
        'response_time_ms',
        'is_successful',
        'checked_at',
    )

    list_filter = ('is_successful', 'status_code')
    readonly_fields = (
        'monitored_api',
        'status_code',
        'response_time_ms',
        'is_successful',
        'error_message',
        'checked_at',
    )