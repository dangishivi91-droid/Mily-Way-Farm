from django.http import JsonResponse
from rest_framework import filters, viewsets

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
from .serializer import (
    ContactMessageSerializer,
    CustomerSerializer,
    FarmManagerSerializer,
    FarmSettingsSerializer,
    FinanceTransactionSerializer,
    MilkCollectionSerializer,
    ProductSerializer,
    SaleSerializer,
    SubscriptionSerializer,
    VendorSerializer,
)


def api_home(request):
    return JsonResponse({"message": "Dairy API is running"})


class CustomerViewSet(viewsets.ModelViewSet):
    queryset = Customer.objects.all().order_by("-id")
    serializer_class = CustomerSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["name", "phone", "address", "plan"]


class VendorViewSet(viewsets.ModelViewSet):
    queryset = Vendor.objects.all().order_by("-id")
    serializer_class = VendorSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["name", "phone", "village"]


class FarmManagerViewSet(viewsets.ModelViewSet):
    queryset = FarmManager.objects.all().order_by("-id")
    serializer_class = FarmManagerSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["name", "phone", "role", "area"]


class MilkCollectionViewSet(viewsets.ModelViewSet):
    queryset = MilkCollection.objects.all().order_by("-collected_at")
    serializer_class = MilkCollectionSerializer


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all().order_by("name")
    serializer_class = ProductSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["name", "category"]


class SaleViewSet(viewsets.ModelViewSet):
    queryset = Sale.objects.all().order_by("-sold_at")
    serializer_class = SaleSerializer


class FinanceTransactionViewSet(viewsets.ModelViewSet):
    queryset = FinanceTransaction.objects.all().order_by("-created_at")
    serializer_class = FinanceTransactionSerializer


class SubscriptionViewSet(viewsets.ModelViewSet):
    queryset = Subscription.objects.all().order_by("-created_at")
    serializer_class = SubscriptionSerializer


class ContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.all().order_by("-created_at")
    serializer_class = ContactMessageSerializer


class FarmSettingsViewSet(viewsets.ModelViewSet):
    queryset = FarmSettings.objects.all().order_by("-id")
    serializer_class = FarmSettingsSerializer