import ContentPage from "./ContentPage"

export default function CancellationPolicy() {
  return (
    <ContentPage
      title={"Cancellation Policy"}
      subtitle={"Information about cancelling an order."}
      sections={[["Cancellation Requests","Contact customer care as soon as possible with your order number to request a cancellation."],["Order Status","Cancellation depends on the order\u0027s processing and dispatch status."],["Refunds","If cancellation is approved and payment has been collected, refund details will be shared with you."],["Assistance","Call or WhatsApp +91 92178 73328 for help."]]}
    />
  )
}
