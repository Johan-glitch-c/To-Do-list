from django.db import models

# Create your models here.

class Category(models.Model):
    category_name = models.CharField(max_length=200,blank=False,verbose_name="Category Name")


    def __str__(self):
        return self.category_name


    class Meta:
        verbose_name = "Category"
        verbose_name_plural = "Categories"


class Task(models.Model):
    task_name = models.CharField(max_length=200,blank=False,verbose_name="Task Name")
    category = models.ForeignKey(Category,on_delete=models.CASCADE,blank=True,null=True,verbose_name="Category")
    class Meta:
        verbose_name = "Task"
        verbose_name_plural = "Tasks"
    def __str__(self):
         return self.task_name

