import ContentPage from "./ContentPage"

export default function PaymentSecurity() {
  return (
    <ContentPage
      title={"Payment Information"}
      subtitle={"Payment options available at checkout."}
      sections={[["Payment Methods","Available payment methods are displayed during checkout and may include UPI, cards, net banking and Cash on Delivery."],["Secure Checkout","Please use the checkout flow on our website and never share your OTP, PIN or password with anyone."],["Payment Help","For payment-related questions, contact support@lakhnavilibaas.com."]]}
    />
  )
}
