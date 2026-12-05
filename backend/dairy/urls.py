from django.urls import include, path
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register("customers", views.CustomerViewSet, basename="customer")
router.register("vendors", views.VendorViewSet, basename="vendor")
router.register("managers", views.FarmManagerViewSet, basename="manager")
router.register("collections", views.MilkCollectionViewSet, basename="collection")
router.register("products", views.ProductViewSet, basename="product")
router.register("sales", views.SaleViewSet, basename="sale")
router.register("transactions", views.FinanceTransactionViewSet, basename="transaction")
router.register("subscriptions", views.SubscriptionViewSet, basename="subscription")
router.register("messages", views.ContactMessageViewSet, basename="message")
router.register("farm-settings", views.FarmSettingsViewSet, basename="farm-settings")

urlpatterns = [
    path("", views.api_home, name="api-home"),
    path("", include(router.urls)),
]