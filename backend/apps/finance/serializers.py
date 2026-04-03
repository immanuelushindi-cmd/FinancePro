from rest_framework import serializers
from .models import Category, Transaction, Budget, SavingsGoal

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id','name','type','color','icon']

class TransactionSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    class Meta:
        model = Transaction
        fields = ['id','category','category_name','description','amount','type','date','notes','created_at']
        read_only_fields = ['id','created_at']

class BudgetSerializer(serializers.ModelSerializer):
    class Meta:
        model = Budget
        fields = ['id','category','monthly_limit','month']

class GoalSerializer(serializers.ModelSerializer):
    progress_pct = serializers.SerializerMethodField()
    class Meta:
        model = SavingsGoal
        fields = ['id','name','target_amount','current_amount','progress_pct','deadline','emoji','created_at']
        read_only_fields = ['id','created_at']
    def get_progress_pct(self, obj):
        if obj.target_amount == 0: return 0
        return round(float(obj.current_amount) / float(obj.target_amount) * 100, 1)
