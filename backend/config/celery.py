
import os
from celery import Celery

# Set the default Django settings module
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')

# Create Celery application
app = Celery('config')

# Load Celery settings from Django settings.py
app.config_from_object('django.conf:settings', namespace='CELERY')

# Automatically discover tasks from Django apps
app.autodiscover_tasks()
