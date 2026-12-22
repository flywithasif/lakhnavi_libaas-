import ContentPage from "./ContentPage"

export default function FAQ() {
  return (
    <ContentPage
      title={"Frequently Asked Questions"}
      subtitle={"Quick answers to common questions."}
      sections={[["Do you deliver across India?","We aim to provide Pan-India delivery, subject to PIN code serviceability."],["Is Cash on Delivery available?","COD availability is subject to order and PIN code eligibility. Check checkout for available options."],["How can I track my order?","Use the order details shared with you or contact customer care for assistance."],["How can I contact you?","Call or WhatsApp +91 92178 73328 or email support@lakhnavilibaas.com."]]}
    />
  )
}
