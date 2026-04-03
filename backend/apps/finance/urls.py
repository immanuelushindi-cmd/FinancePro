from django.urls import path
from .views import CategoryListCreate, TransactionListCreate, TransactionDetail, BudgetListCreate, GoalListCreate, GoalDetail, FinanceSummary
urlpatterns = [
    path('categories/', CategoryListCreate.as_view()),
    path('transactions/', TransactionListCreate.as_view()),
    path('transactions/<int:pk>/', TransactionDetail.as_view()),
    path('budgets/', BudgetListCreate.as_view()),
    path('goals/', GoalListCreate.as_view()),
    path('goals/<int:pk>/', GoalDetail.as_view()),
    path('summary/', FinanceSummary.as_view()),
]
