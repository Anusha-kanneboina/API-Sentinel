"""
URL configuration for config project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from users.views import UserRegistrationView,UserProfileView
from organizations.views import (CompanyListCreateView,CompanyDetailView,CompanyUpdateView,CompanyDeleteView)
from monitoring.views import (APICheckHistoryView, MonitoredAPIListCreateView,MonitoredAPIDetailView,MonitoredAPIUpdateView,MonitoredAPIDeleteView)
from monitoring.views import (APICheckView,APIStatisticsView,DashboardStatisticsView, APIOverviewView,)

urlpatterns = [
    path('admin/', admin.site.urls),

    # User Registration
    path('api/register/', UserRegistrationView.as_view(), name='user-register'),

    # JWT Authentication
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # User APIs
    path('api/profile/', UserProfileView.as_view(), name='user-profile'),
    path('api/companies/', CompanyListCreateView.as_view(), name='company-list-create'),
    path('api/companies/<int:pk>/', CompanyDetailView.as_view(), name='company-detail'),
    path('api/companies/<int:pk>/update/', CompanyUpdateView.as_view(), name='company-update'),
    path('api/companies/<int:pk>/delete/', CompanyDeleteView.as_view(), name='company-delete'),
    path('api/monitoring/',MonitoredAPIListCreateView.as_view(),name='monitoring-list-create'),
    path('api/monitoring/<int:pk>/', MonitoredAPIDetailView.as_view(), name='monitoring-detail'),
    path('api/monitoring/<int:pk>/update/',MonitoredAPIUpdateView.as_view(),name='monitoring-update'),
    path('api/monitoring/<int:pk>/delete/',MonitoredAPIDeleteView.as_view(),name='monitoring-delete'),
    path('api/monitoring/<int:pk>/check/',APICheckView.as_view(),name='monitoring-check'),
    path('api/monitoring/<int:pk>/history/',APICheckHistoryView.as_view(),name='monitoring-history'),
    path('api/monitoring/<int:pk>/statistics/',APIStatisticsView.as_view(),name='monitoring-statistics'),
    path('api/monitoring/dashboard/',DashboardStatisticsView.as_view(),name='dashboard-statistics'),
    path('api/monitoring/overview/',APIOverviewView.as_view(),name='api-overview'),
]