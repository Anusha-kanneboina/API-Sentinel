
from django.urls import path

from .views import (
    MonitoredAPIListCreateView,
    MonitoredAPIDetailView,
    MonitoredAPIUpdateView,
    MonitoredAPIDeleteView,
    APICheckView,
    APICheckHistoryView,
    APIStatisticsView,
    DashboardStatisticsView,
)
from .views import APICheckHistoryView

urlpatterns = [
    path('', MonitoredAPIListCreateView.as_view(), name='monitoring-list-create'),
    path('<int:pk>/', MonitoredAPIDetailView.as_view(), name='monitoring-detail'),
    path('<int:pk>/update/', MonitoredAPIUpdateView.as_view(), name='monitoring-update'),
    path('<int:pk>/delete/', MonitoredAPIDeleteView.as_view(), name='monitoring-delete'),
    path('<int:pk>/check/', APICheckView.as_view(), name='api-check'),
    path('<int:pk>/history/', APICheckHistoryView.as_view(), name='api-check-history'),
    path('<int:pk>/statistics/', APIStatisticsView.as_view(), name='api-statistics'),
    path('dashboard/', DashboardStatisticsView.as_view(), name='dashboard-statistics'),
    path('apis/<int:pk>/history/', APICheckHistoryView.as_view(),name='api-check-history'),
]
