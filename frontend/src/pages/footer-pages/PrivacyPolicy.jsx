import ContentPage from "./ContentPage"

export default function PrivacyPolicy() {
  return (
    <ContentPage
      title={"Privacy Policy"}
      subtitle={"Your privacy matters to us."}
      sections={[["Information We Collect","Information you provide while browsing, creating an account, contacting us or placing an order may be used to provide our services."],["How Information Is Used","Information may be used for order processing, customer support, service improvement and relevant communications."],["Data Protection","We take reasonable steps to protect information and limit access to authorised purposes."],["Your Questions","For privacy-related questions, contact support@lakhnavilibaas.com."]]}
    />
  )
}
