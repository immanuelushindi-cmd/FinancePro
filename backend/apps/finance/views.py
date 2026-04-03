from rest_framework import generics, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Sum, Q
from django.utils import timezone
from .models import Category, Transaction, Budget, SavingsGoal
from .serializers import CategorySerializer, TransactionSerializer, BudgetSerializer, GoalSerializer

class CategoryListCreate(generics.ListCreateAPIView):
    serializer_class = CategorySerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Category.objects.filter(user=self.request.user)
    def perform_create(self, s): s.save(user=self.request.user)

class TransactionListCreate(generics.ListCreateAPIView):
    serializer_class = TransactionSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Transaction.objects.filter(user=self.request.user)
    def perform_create(self, s): s.save(user=self.request.user)

class TransactionDetail(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = TransactionSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Transaction.objects.filter(user=self.request.user)

class BudgetListCreate(generics.ListCreateAPIView):
    serializer_class = BudgetSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Budget.objects.filter(user=self.request.user)
    def perform_create(self, s): s.save(user=self.request.user)

class GoalListCreate(generics.ListCreateAPIView):
    serializer_class = GoalSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return SavingsGoal.objects.filter(user=self.request.user)
    def perform_create(self, s): s.save(user=self.request.user)

class GoalDetail(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = GoalSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return SavingsGoal.objects.filter(user=self.request.user)

class FinanceSummary(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def get(self, request):
        txns = Transaction.objects.filter(user=request.user)
        income = txns.filter(type='income').aggregate(t=Sum('amount'))['t'] or 0
        expenses = txns.filter(type='expense').aggregate(t=Sum('amount'))['t'] or 0
        by_cat = list(txns.filter(type='expense').values('category__name','category__color').annotate(total=Sum('amount')).order_by('-total')[:6])
        return Response({'total_income': float(income), 'total_expenses': float(expenses), 'net_savings': float(income - expenses), 'by_category': by_cat})
