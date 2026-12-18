import ContentPage from "./ContentPage"

export default function ShippingPolicy() {
  return (
    <ContentPage
      title={"Shipping \u0026 Delivery"}
      subtitle={"Delivery information for orders across India."}
      sections={[["Pan-India Delivery","Lakhnavi Libaas aims to serve customers across India. Serviceability depends on the delivery PIN code."],["Shipping Charges","Applicable shipping charges, if any, will be shown at checkout before payment."],["Delivery Updates","Order and shipment updates will be shared using the contact details provided at checkout."],["Need Help?","Contact customer care for assistance with a delivery."]]}
    />
  )
}
