from rest_framework import serializers
from .models import (
    ContactMessage,
    Customer,
    FarmManager,
    FarmSettings,
    FinanceTransaction,
    MilkCollection,
    Product,
    Sale,
    Subscription,
    Vendor,
)


class CustomerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = "__all__"


class VendorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vendor
        fields = "__all__"


class FarmManagerSerializer(serializers.ModelSerializer):
    class Meta:
        model = FarmManager
        fields = "__all__"


class MilkCollectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = MilkCollection
        fields = "__all__"
        read_only_fields = ["total"]


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = "__all__"


class SaleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Sale
        fields = "__all__"
        read_only_fields = ["total"]


class FinanceTransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = FinanceTransaction
        fields = "__all__"


class SubscriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subscription
        fields = "__all__"


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = "__all__"
        read_only_fields = ["created_at"]


class FarmSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = FarmSettings
        fields = "__all__"