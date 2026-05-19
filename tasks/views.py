from django.shortcuts import render, redirect
from .models import Task
from .forms import TaskForm


def first_page(request):

    if request.method == 'POST':
        form = TaskForm(request.POST)

        if form.is_valid():
            form.save()
            return redirect('index')

    else:
        form = TaskForm()

    tasks = Task.objects.all()

    context = {
        'tasks': tasks,
        'form': form
    }

    return render(request, 'index.html', context)