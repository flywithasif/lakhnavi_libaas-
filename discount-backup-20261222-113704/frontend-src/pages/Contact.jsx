import { useRef, useState } from "react";
import {
  ArrowRight, ArrowUpRight, CheckCircle2, Clock3, Headset,
  MessageCircle, Package, RefreshCcw, CreditCard, Upload,
  Search, FileText, ShieldCheck, X, Phone, Mail, Ticket,
  ChevronRight, ImagePlus
} from "lucide-react";

const STORAGE_KEY = "lakhnavi_support_tickets";

const categories = [
  { name: "Order & Delivery", icon: Package, description: "Delayed, missing or damaged orders" },
  { name: "Return & Exchange", icon: RefreshCcw, description: "Return, exchange or size assistance" },
  { name: "Payment & Refund", icon: CreditCard, description: "Payment failures and refunds" },
  { name: "Product Enquiry", icon: FileText, description: "Product details and availability" },
  { name: "Other Assistance", icon: Headset, description: "Anything else we can help with" },
];

function getTickets() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export default function Contact() {
  const [activeTab, setActiveTab] = useState("raise");
  const [selectedCategory, setSelectedCategory] = useState("Order & Delivery");
  const [attachments, setAttachments] = useState([]);
  const [ticket, setTicket] = useState(null);
  const [lookupId, setLookupId] = useState("");
  const [lookupEmail, setLookupEmail] = useState("");
  const [lookupError, setLookupError] = useState("");
  const [lookupResult, setLookupResult] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    orderId: "",
    subject: "",
    description: "",
  });

  const updateForm = (key, value) => {
    setForm(previous => ({ ...previous, [key]: value }));
  };

  const handleFiles = (event) => {
    const files = Array.from(event.target.files || []);
    const valid = files.filter(file =>
      file.type.startsWith("image/") && file.size <= 5 * 1024 * 1024
    );

    setAttachments(previous => [...previous, ...valid].slice(0, 3));
    event.target.value = "";
  };

  const removeAttachment = (index) => {
    setAttachments(previous => previous.filter((_, i) => i !== index));
  };

  const submitTicket = (event) => {
    event.preventDefault();

    const id = "LL" + Date.now().toString().slice(-9);

    const newTicket = {
      id,
      category: selectedCategory,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      orderId: form.orderId.trim(),
      subject: form.subject.trim(),
      description: form.description.trim(),
      attachments: attachments.map(file => ({
        name: file.name,
        type: file.type,
        size: file.size
      })),
      status: "Open",
      createdAt: new Date().toISOString(),
    };

    const existing = getTickets();
    existing.unshift(newTicket);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));

    setTicket(newTicket);
    setSubmitted(true);
    setLookupResult(null);
  };

  const trackTicket = (event) => {
    event.preventDefault();
    setLookupError("");
    setLookupResult(null);

    const found = getTickets().find(item =>
      item.id.toLowerCase() === lookupId.trim().toLowerCase() &&
      item.email.toLowerCase() === lookupEmail.trim().toLowerCase()
    );

    if (!found) {
      setLookupError("No matching ticket found. Please check your ticket ID and email address.");
      return;
    }

    setLookupResult(found);
  };

  const resetForm = () => {
    setSubmitted(false);
    setTicket(null);
    setAttachments([]);
    setForm({
      name: "",
      email: "",
      phone: "",
      orderId: "",
      subject: "",
      description: "",
    });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F6F1] text-[#10213A]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#071A32] text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=2000&q=85"
            alt="Lakhnavi Libaas collection"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A32] via-[#071A32]/90 to-[#071A32]/35" />
        </div>

        <div className="relative mx-auto max-w-[1450px] px-6 py-24 sm:px-12 lg:px-24 lg:py-32">
          <div className="mb-8 flex items-center gap-3 text-[9px] uppercase tracking-[4px] text-[#D9BD91]">
            <span className="h-px w-10 bg-[#D9BD91]" />
            THE LAKHNAVI LIBAAS EXPERIENCE
          </div>
          <h1 className="max-w-4xl font-serif text-5xl leading-[1.08] sm:text-7xl lg:text-[92px]">
            Exceptional care.
            <br />
            <span className="italic text-[#D9BD91]">Every detail matters.</span>
          </h1>
          <div className="mt-10 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-lg text-sm leading-8 text-white/65">
              Your experience matters to us. Raise a support request or
              track an existing enquiry with our customer care centre.
            </p>
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[2px] text-[#D9BD91]">
              <ShieldCheck size={19} strokeWidth={1.4} />
              Dedicated customer assistance
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE PROMISE */}
      <section className="border-b border-[#E4DDD1] bg-[#F0EBE2]">
        <div className="mx-auto grid max-w-[1250px] grid-cols-1 divide-y divide-[#DDD4C7] px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center justify-center gap-4 py-6 sm:py-8">
            <Clock3 className="text-[#A17D4F]" size={21} />
            <div>
              <p className="text-[10px] uppercase tracking-[2px]">Support hours</p>
              <p className="mt-1 text-xs text-[#777168]">10:30 AM – 6:30 PM IST</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 py-6 sm:py-8">
            <MessageCircle className="text-[#A17D4F]" size={21} />
            <div>
              <p className="text-[10px] uppercase tracking-[2px]">WhatsApp assistance</p>
              <p className="mt-1 text-xs text-[#777168]">+91 92178 73328</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 py-6 sm:py-8">
            <Headset className="text-[#A17D4F]" size={21} />
            <div>
              <p className="text-[10px] uppercase tracking-[2px]">Customer care</p>
              <p className="mt-1 text-xs text-[#777168]">Here to assist you</p>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CENTRE */}
      <section className="px-4 py-16 sm:px-8 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1250px]">

          <div className="mb-12 text-center">
            <p className="mb-4 text-[9px] uppercase tracking-[4px] text-[#A17D4F]">
              CUSTOMER CARE CENTRE
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl">
              How can we assist you?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#81796D]">
              Choose the service you need. Our support experience is
              designed to make every interaction simple.
            </p>
          </div>

          <div className="mx-auto max-w-[1050px]">
            <div className="grid grid-cols-2 border border-[#DED6CA] bg-white sm:grid-cols-2">
              <button
                onClick={() => { setActiveTab("raise"); setLookupResult(null); }}
                className={`flex items-center justify-center gap-3 px-4 py-5 text-[10px] uppercase tracking-[2px] transition sm:text-xs ${activeTab === "raise" ? "bg-[#071A32] text-white" : "text-[#81796D] hover:bg-[#F1EDE5]"}`}
              >
                <Ticket size={17} />
                Raise a ticket
              </button>
              <button
                onClick={() => { setActiveTab("track"); setSubmitted(false); }}
                className={`flex items-center justify-center gap-3 px-4 py-5 text-[10px] uppercase tracking-[2px] transition sm:text-xs ${activeTab === "track" ? "bg-[#071A32] text-white" : "text-[#81796D] hover:bg-[#F1EDE5]"}`}
              >
                <Search size={17} />
                Track your ticket
              </button>
            </div>

            <div className="border border-t-0 border-[#DED6CA] bg-white p-5 sm:p-9 lg:p-14">

              {submitted && ticket ? (
                <div className="mx-auto max-w-xl py-10 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EDF2E9] text-[#607A56]">
                    <CheckCircle2 size={38} strokeWidth={1.3} />
                  </div>
                  <p className="mt-8 text-[10px] uppercase tracking-[4px] text-[#A17D4F]">REQUEST CREATED</p>
                  <h2 className="mt-4 font-serif text-4xl sm:text-5xl">Thank you.</h2>
                  <p className="mt-5 text-sm leading-7 text-[#777168]">
                    Your demo support ticket has been saved in this browser.
                    Keep your ticket ID for future lookup on this device.
                  </p>
                  <div className="mt-9 border border-[#DED6CA] bg-[#F8F6F1] p-6">
                    <p className="text-[9px] uppercase tracking-[3px] text-[#8D8375]">YOUR TICKET REFERENCE</p>
                    <p className="mt-3 font-serif text-3xl tracking-wider">{ticket.id}</p>
                    <p className="mt-3 text-xs text-[#81796D]">Status: Open · {ticket.category}</p>
                    <button
                      onClick={() => navigator.clipboard?.writeText(ticket.id)}
                      className="mt-5 border-b border-[#A17D4F] pb-1 text-[10px] uppercase tracking-[2px] text-[#A17D4F]"
                    >
                      Copy ticket ID
                    </button>
                  </div>
                  <button
                    onClick={() => { resetForm(); setActiveTab("track"); setLookupId(ticket.id); setLookupEmail(ticket.email); }}
                    className="mt-8 bg-[#071A32] px-8 py-4 text-[10px] uppercase tracking-[2px] text-white hover:bg-[#A17D4F]"
                  >
                    Track this ticket <ArrowRight className="ml-3 inline" size={15} />
                  </button>
                  <div>
                    <button onClick={resetForm} className="mt-5 text-xs text-[#81796D] underline underline-offset-4">
                      Raise another request
                    </button>
                  </div>
                </div>
              ) : activeTab === "raise" ? (
                <>
                  <div className="mb-10">
                    <p className="text-[9px] uppercase tracking-[3px] text-[#A17D4F]">01 / SELECT A SERVICE</p>
                    <h3 className="mt-3 font-serif text-3xl sm:text-4xl">What do you need help with?</h3>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {categories.map(({ name, icon: Icon, description }) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setSelectedCategory(name)}
                        className={`flex items-start gap-4 border p-5 text-left transition ${selectedCategory === name ? "border-[#A17D4F] bg-[#F7F2E9]" : "border-[#E6E0D6] hover:border-[#B9A27F]"}`}
                      >
                        <Icon size={21} className={selectedCategory === name ? "text-[#A17D4F]" : "text-[#8A8276]"} />
                        <span>
                          <span className="block text-xs font-medium">{name}</span>
                          <span className="mt-2 block text-[10px] leading-5 text-[#898174]">{description}</span>
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="my-10 h-px bg-[#E5DED3]" />
                  <div className="mb-8">
                    <p className="text-[9px] uppercase tracking-[3px] text-[#A17D4F]">02 / YOUR DETAILS</p>
                    <h3 className="mt-3 font-serif text-3xl sm:text-4xl">Tell us a little about yourself.</h3>
                  </div>

                  <form onSubmit={submitTicket} className="space-y-8">
                    <div className="grid gap-7 sm:grid-cols-2">
                      <div>
                        <label className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#777168]">Full name *</label>
                        <input required maxLength={100} value={form.name} onChange={e => updateForm("name", e.target.value)} placeholder="Your full name" className="w-full border-b border-[#D8D0C3] bg-transparent py-3 text-sm outline-none focus:border-[#A17D4F]" />
                      </div>
                      <div>
                        <label className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#777168]">Email address *</label>
                        <input required type="email" maxLength={150} value={form.email} onChange={e => updateForm("email", e.target.value)} placeholder="you@example.com" className="w-full border-b border-[#D8D0C3] bg-transparent py-3 text-sm outline-none focus:border-[#A17D4F]" />
                      </div>
                      <div>
                        <label className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#777168]">Mobile number *</label>
                        <input required type="tel" maxLength={20} value={form.phone} onChange={e => updateForm("phone", e.target.value)} placeholder="+91 XXXXX XXXXX" className="w-full border-b border-[#D8D0C3] bg-transparent py-3 text-sm outline-none focus:border-[#A17D4F]" />
                      </div>
                      <div>
                        <label className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#777168]">Order ID (if applicable)</label>
                        <input maxLength={80} value={form.orderId} onChange={e => updateForm("orderId", e.target.value)} placeholder="e.g. LL-100245" className="w-full border-b border-[#D8D0C3] bg-transparent py-3 text-sm outline-none focus:border-[#A17D4F]" />
                      </div>
                    </div>

                    <div>
                      <label className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#777168]">Subject *</label>
                      <input required maxLength={150} value={form.subject} onChange={e => updateForm("subject", e.target.value)} placeholder="Briefly describe your issue" className="w-full border-b border-[#D8D0C3] bg-transparent py-3 text-sm outline-none focus:border-[#A17D4F]" />
                    </div>

                    <div>
                      <label className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#777168]">Describe your concern *</label>
                      <textarea required minLength={10} maxLength={2000} rows={5} value={form.description} onChange={e => updateForm("description", e.target.value)} placeholder="Please share the details so our team can understand your concern..." className="w-full resize-y border border-[#DED6CA] bg-[#FAF9F6] p-4 text-sm leading-7 outline-none focus:border-[#A17D4F]" />
                      <p className="mt-2 text-right text-[10px] text-[#9A9184]">{form.description.length}/2000</p>
                    </div>

                    <div>
                      <label className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#777168]">Attachments (optional)</label>
                      <input ref={fileRef} type="file" accept="image/*" multiple onChange={handleFiles} className="hidden" />
                      <button type="button" onClick={() => fileRef.current?.click()} className="flex w-full items-center justify-center gap-3 border border-dashed border-[#CFC4B4] bg-[#FAF9F6] px-5 py-7 text-xs text-[#777168] transition hover:border-[#A17D4F]">
                        <ImagePlus size={20} className="text-[#A17D4F]" />
                        Upload images · Maximum 3 images, 5 MB each
                      </button>
                      {attachments.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {attachments.map((file, i) => (
                            <span key={i} className="flex items-center gap-2 bg-[#F0EBE2] px-3 py-2 text-[10px]">
                              {file.name}
                              <button type="button" onClick={() => removeAttachment(i)}><X size={13}/></button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-4 border-t border-[#E5DED3] pt-7 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-sm text-[10px] leading-6 text-[#938A7E]">
                        By submitting, you agree to share these details for handling this demo support request.
                      </p>
                      <button type="submit" className="flex items-center justify-center gap-5 bg-[#071A32] px-8 py-5 text-[10px] uppercase tracking-[2px] text-white transition hover:bg-[#A17D4F]">
                        Create support ticket <ArrowRight size={17}/>
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="mx-auto max-w-xl py-6">
                  <div className="mb-9 text-center">
                    <p className="text-[9px] uppercase tracking-[3px] text-[#A17D4F]">TICKET MANAGEMENT</p>
                    <h3 className="mt-4 font-serif text-4xl sm:text-5xl">Track your request.</h3>
                    <p className="mt-4 text-sm leading-7 text-[#81796D]">Enter the ticket reference and email used when raising your request.</p>
                  </div>

                  <form onSubmit={trackTicket} className="space-y-7">
                    <div>
                      <label className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#777168]">Ticket reference *</label>
                      <input required value={lookupId} onChange={e => setLookupId(e.target.value)} placeholder="e.g. LL123456789" className="w-full border-b border-[#D8D0C3] bg-transparent py-4 text-sm outline-none focus:border-[#A17D4F]" />
                    </div>
                    <div>
                      <label className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#777168]">Registered email *</label>
                      <input required type="email" value={lookupEmail} onChange={e => setLookupEmail(e.target.value)} placeholder="you@example.com" className="w-full border-b border-[#D8D0C3] bg-transparent py-4 text-sm outline-none focus:border-[#A17D4F]" />
                    </div>
                    {lookupError && <p className="border border-red-200 bg-red-50 p-4 text-xs leading-6 text-red-700">{lookupError}</p>}
                    <button type="submit" className="flex w-full items-center justify-between bg-[#071A32] px-7 py-5 text-[10px] uppercase tracking-[2px] text-white transition hover:bg-[#A17D4F]">
                      Find my ticket <Search size={17}/>
                    </button>
                  </form>

                  {lookupResult && (
                    <div className="mt-10 border border-[#DED6CA] bg-[#F8F6F1] p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-[9px] uppercase tracking-[2px] text-[#8A8174]">Ticket reference</p>
                        <span className="bg-[#E7EBDD] px-3 py-2 text-[9px] uppercase tracking-[1px] text-[#536849]">{lookupResult.status}</span>
                      </div>
                      <p className="mt-2 font-serif text-2xl">{lookupResult.id}</p>
                      <div className="mt-6 space-y-4 border-t border-[#DED6CA] pt-5 text-xs">
                        <div className="flex justify-between gap-3"><span className="text-[#8A8174]">Category</span><span>{lookupResult.category}</span></div>
                        <div className="flex justify-between gap-3"><span className="text-[#8A8174]">Subject</span><span className="text-right">{lookupResult.subject}</span></div>
                        <div className="flex justify-between gap-3"><span className="text-[#8A8174]">Date created</span><span>{new Date(lookupResult.createdAt).toLocaleDateString("en-IN")}</span></div>
                      </div>
                      <p className="mt-6 border-t border-[#DED6CA] pt-5 text-[10px] leading-6 text-[#8A8174]">
                        This is locally stored demo ticket information. Live agent replies and real status updates require backend integration.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ALTERNATIVE CONTACT */}
      <section className="bg-[#071A32] px-6 py-20 text-white sm:px-12 lg:px-20 lg:py-24">
        <div className="mx-auto flex max-w-[1150px] flex-col justify-between gap-12 lg:flex-row lg:items-center">
          <div>
            <p className="mb-5 text-[9px] uppercase tracking-[4px] text-[#D9BD91]">PREFER A PERSONAL CONVERSATION?</p>
            <h2 className="font-serif text-4xl sm:text-5xl">We're just a message away.</h2>
            <p className="mt-5 text-sm text-white/55">Our customer care team is available from 10:30 AM to 6:30 PM IST.</p>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row">
            <a href="https://wa.me/919217873328" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 border border-[#D9BD91]/60 px-7 py-4 text-[10px] uppercase tracking-[2px] text-[#D9BD91] transition hover:bg-[#D9BD91] hover:text-[#071A32]">
              <MessageCircle size={17}/> WhatsApp
            </a>
            <a href="mailto:support@lakhnavilibaas.com" className="inline-flex items-center justify-center gap-3 bg-[#D9BD91] px-7 py-4 text-[10px] uppercase tracking-[2px] text-[#071A32] transition hover:bg-white">
              <Mail size={17}/> Email support
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
