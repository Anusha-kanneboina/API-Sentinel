from django.shortcuts import render

# Create your views here.

from rest_framework.generics import ListCreateAPIView,RetrieveUpdateDestroyAPIView,UpdateAPIView,DestroyAPIView
from rest_framework.permissions import IsAuthenticated

from .models import MonitoredAPI
from .serializers import MonitoredAPISerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.generics import ListAPIView
from .models import APICheckResult
from .serializers import APICheckResultSerializer
from .services import check_api_health
from django.db.models import Count, Q
from django.db.models import Avg, Min, Max
from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated

from .models import APICheckResult
from .serializers import APICheckResultSerializer
from django.db.models import F,Q
from datetime import date
from rest_framework.exceptions import ValidationError


class MonitoredAPIListCreateView(ListCreateAPIView):

    serializer_class = MonitoredAPISerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return MonitoredAPI.objects.filter(
            company__owner=self.request.user
        )

class MonitoredAPIDetailView(RetrieveUpdateDestroyAPIView):

    serializer_class = MonitoredAPISerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return MonitoredAPI.objects.filter(
            company__owner=self.request.user
        )

class MonitoredAPIUpdateView(UpdateAPIView):
    serializer_class = MonitoredAPISerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return MonitoredAPI.objects.filter(
            company__owner=self.request.user
        )

class MonitoredAPIDeleteView(DestroyAPIView):
    serializer_class = MonitoredAPISerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return MonitoredAPI.objects.filter(
            company__owner=self.request.user
        )

class APICheckView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):

        try:
            monitored_api = MonitoredAPI.objects.get(
                pk=pk,
                company__owner=request.user
            )

        except MonitoredAPI.DoesNotExist:
            return Response(
                {"error": "Monitored API not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        if not monitored_api.is_active:
            return Response(
                {"error": "This monitored API is inactive."},
                status=status.HTTP_400_BAD_REQUEST
            )

        result = check_api_health(monitored_api)

        serializer = APICheckResultSerializer(result)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

class APICheckHistoryView(ListAPIView):

    serializer_class = APICheckResultSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return APICheckResult.objects.filter(
            monitored_api__pk=self.kwargs['pk'],
            monitored_api__company__owner=self.request.user
        ).order_by('-checked_at')


class APIStatisticsView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:
            monitored_api = MonitoredAPI.objects.get(
                pk=pk,
                company__owner=request.user
            )

        except MonitoredAPI.DoesNotExist:
            return Response(
                {"error": "Monitored API not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        results = APICheckResult.objects.filter(
            monitored_api=monitored_api
        )

        total_checks = results.count()

        successful_checks = results.filter(
            is_successful=True
        ).count()

        failed_checks = results.filter(
            is_successful=False
        ).count()

        uptime_percentage = (
            (successful_checks / total_checks) * 100
            if total_checks > 0 else 0
        )

        failure_percentage = (
            (failed_checks / total_checks) * 100
            if total_checks > 0 else 0
        )

        response_stats = results.aggregate(
            average_response_time=Avg('response_time_ms'),
            fastest_response_time=Min('response_time_ms'),
            slowest_response_time=Max('response_time_ms')
        )

        return Response({
            "api_name": monitored_api.name,
            "total_checks": total_checks,
            "successful_checks": successful_checks,
            "failed_checks": failed_checks,
            "uptime_percentage": round(uptime_percentage, 2),
            "failure_percentage": round(failure_percentage, 2),
            "average_response_time_ms": round(response_stats['average_response_time'], 2) if response_stats['average_response_time'] is not None else None,
            "fastest_response_time_ms": response_stats['fastest_response_time'],
            "slowest_response_time_ms": response_stats['slowest_response_time']
        })




class DashboardStatisticsView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        # Get all APIs belonging to the logged-in user.
        monitored_apis = MonitoredAPI.objects.filter(
            company__owner=request.user
        )

        total_apis = monitored_apis.count()

        active_apis = monitored_apis.filter(
            is_active=True
        ).count()

        inactive_apis = monitored_apis.filter(
            is_active=False
        ).count()

        # Get all health check results for the user's APIs.
        results = APICheckResult.objects.filter(
            monitored_api__company__owner=request.user
        )

        total_checks = results.count()

        successful_checks = results.filter(
            is_successful=True
        ).count()

        failed_checks = results.filter(
            is_successful=False
        ).count()

        # Calculate overall uptime percentage.
        uptime_percentage = (
            (successful_checks / total_checks) * 100
            if total_checks > 0 else 0
        )

        # Calculate response time statistics.
        response_stats = results.aggregate(
            average_response_time=Avg('response_time_ms'),
            fastest_response_time=Min('response_time_ms'),
            slowest_response_time=Max('response_time_ms')
        )

        # Get the latest health check.
        latest_check = results.order_by('-checked_at').first()

        return Response({

            "total_apis": total_apis,
            "active_apis": active_apis,
            "inactive_apis": inactive_apis,

            "total_checks": total_checks,
            "successful_checks": successful_checks,
            "failed_checks": failed_checks,

            "overall_uptime_percentage": round(
                uptime_percentage, 2
            ),

            "average_response_time_ms": (
                round(response_stats['average_response_time'], 2)
                if response_stats['average_response_time'] is not None
                else None
            ),

            "fastest_response_time_ms": (
                response_stats['fastest_response_time']
            ),

            "slowest_response_time_ms": (
                response_stats['slowest_response_time']
            ),

            "latest_check_status": (
                latest_check.is_successful
                if latest_check else None
            )
        })


class APIOverviewView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        # Get all APIs belonging to the logged-in user.
        monitored_apis = MonitoredAPI.objects.filter(
            company__owner=request.user
        )

        api_data = []

        for monitored_api in monitored_apis:

            results = APICheckResult.objects.filter(
                monitored_api=monitored_api
            )

            # Calculate statistics for this API.
            stats = results.aggregate(
                total_checks=Count('id'),
                successful_checks=Count(
                    'id',
                    filter=Q(is_successful=True)
                ),
                failed_checks=Count(
                    'id',
                    filter=Q(is_successful=False)
                ),
                average_response_time=Avg('response_time_ms'),
                fastest_response_time=Min('response_time_ms'),
                slowest_response_time=Max('response_time_ms')
            )

            total_checks = stats['total_checks']
            successful_checks = stats['successful_checks']

            uptime = (
                (successful_checks / total_checks) * 100
                if total_checks > 0 else 0
            )

            # Get the latest health check.
            latest_check = results.order_by(
                '-checked_at'
            ).first()

            # Determine API status.
            if not monitored_api.is_active:
                api_status = "INACTIVE"

            elif latest_check is None:
                api_status = "UNKNOWN"

            elif latest_check.is_successful:
                api_status = "UP"

            else:
                api_status = "DOWN"

            # Prepare API overview data.
            api_data.append({

                "id": monitored_api.id,
                "api_name": monitored_api.name,
                "endpoint_url": monitored_api.endpoint_url,
                "is_active": monitored_api.is_active,
                "status": api_status,

                "total_checks": total_checks,
                "successful_checks": successful_checks,
                "failed_checks": stats['failed_checks'],

                "uptime_percentage": round(uptime, 2),

                "average_response_time_ms": (
                    round(stats['average_response_time'], 2)
                    if stats['average_response_time'] is not None
                    else None
                ),

                "fastest_response_time_ms": (
                    stats['fastest_response_time']
                ),

                "slowest_response_time_ms": (
                    stats['slowest_response_time']
                ),

                "latest_check_status": (
                    latest_check.is_successful
                    if latest_check else None
                ),

                "last_checked_at": (
                    latest_check.checked_at
                    if latest_check else None
                )
            })

        return Response(api_data)


from .pagination import APICheckHistoryPagination


class APICheckHistoryView(ListAPIView):

    permission_classes = [IsAuthenticated]
    serializer_class = APICheckResultSerializer
    pagination_class = APICheckHistoryPagination

    
    def get_queryset(self):

        queryset = APICheckResult.objects.filter(
            monitored_api__pk=self.kwargs['pk'],
            monitored_api__company__owner=self.request.user
        ).order_by('-checked_at')

        # Get the filter value from the URL.
        status = self.request.query_params.get('status')
        if status and status not in ['success', 'failed']:
            raise ValidationError(
                "Invalid status value. Use success or failed."
            )

        if status == 'success':
            queryset = queryset.filter(is_successful=True)

        elif status == 'failed':
            queryset = queryset.filter(is_successful=False)

        # Search by error message or HTTP status code.
        search = self.request.query_params.get('search')

        if search:
            search_filter = Q(error_message__icontains=search)

            if search.isdigit():
                search_filter |= Q(status_code=int(search))

            queryset = queryset.filter(search_filter)

        # Filter API check history by start date.
        start_date = self.request.query_params.get('start_date')

        if start_date:
            try:
                start_date = date.fromisoformat(start_date)

            except ValueError:
                raise ValidationError(
                    "Invalid start_date format. Use YYYY-MM-DD."
                )

            queryset = queryset.filter(
                checked_at__date__gte=start_date
            )

        # Filter API check history by end date.
        end_date = self.request.query_params.get('end_date')

        if end_date:
            try:
                end_date = date.fromisoformat(end_date)

            except ValueError:
                raise ValidationError(
                    "Invalid end_date format. Use YYYY-MM-DD."
                )

            queryset = queryset.filter(
                checked_at__date__lte=end_date
            )
        if start_date and end_date and start_date > end_date:
            raise ValidationError(
                "start_date cannot be later than end_date."
            )

        # Sorting API check history.
        sort_by = self.request.query_params.get('sort_by', 'latest')
        valid_sort_options = [
        'latest',
        'oldest',
        'fastest',
        'slowest'
        ]

        if sort_by not in valid_sort_options:
            raise ValidationError(
                "Invalid sort_by value. Use latest, oldest, fastest, or slowest."
            )

        if sort_by == 'oldest':
            queryset = queryset.order_by('checked_at')

        elif sort_by == 'fastest':
            queryset = queryset.order_by(
                F('response_time_ms').asc(nulls_last=True)
            )

        elif sort_by == 'slowest':
            queryset = queryset.order_by(
                F('response_time_ms').desc(nulls_last=True)
            )

        else:
            queryset = queryset.order_by('-checked_at')

        return queryset
        


