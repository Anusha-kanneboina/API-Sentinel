
from rest_framework import serializers
from .models import MonitoredAPI
from .models import APICheckResult

class MonitoredAPISerializer(serializers.ModelSerializer):

    class Meta:
        model = MonitoredAPI

        fields = [
            'id',
            'company',
            'name',
            'endpoint_url',
            'method',
            'expected_status_code',
            'interval_seconds',
            'is_active',
            'created_at',
            'updated_at',
        ]

        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate_company(self, value):
        request = self.context.get('request')

        if request and not value.owner_id == request.user.id:
            raise serializers.ValidationError(
                "You can only register APIs for your own company."
            )

        return value


class APICheckResultSerializer(serializers.ModelSerializer):

    class Meta:
        model = APICheckResult
        fields = [
            'id',
            'monitored_api',
            'status_code',
            'response_time_ms',
            'is_successful',
            'error_message',
            'checked_at',
        ]
        read_only_fields = fields