import ContentPage from "./ContentPage"

export default function TrackOrder() {
  return (
    <ContentPage
      title={"Track Your Order"}
      subtitle={"We are here to help you with your order."}
      sections={[["Order Tracking","For shipment updates, please check the order communication shared with your registered contact details."],["Need Assistance?","Contact +91 92178 73328 with your order number for tracking support."]]}
    />
  )
}
