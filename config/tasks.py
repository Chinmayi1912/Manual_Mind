from celery import shared_task

@shared_task(name="config.tasks.test_task")
def test_task():
    return "Manual Mind background task is working!"