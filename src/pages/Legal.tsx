import type { ReactNode } from 'react';
import { STORE } from '../data/products';

const DOMAIN = STORE.domain;
const PHONE = STORE.phone;
const EMAIL = STORE.email;
const RETURN = STORE.returnAddress;

function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="container mx-auto px-6 lg:px-8 py-16 max-w-3xl">
      <h1 className="text-3xl md:text-5xl font-extrabold text-inkteal mb-3">{title}</h1>
      <div className="h-1.5 w-16 bg-coral rounded-full mb-10" />
      <div className="space-y-5 text-inkteal/75 text-lg leading-relaxed legal-body">{children}</div>
    </div>
  );
}

function H({ children }: { children: ReactNode }) {
  return <h2 className="text-2xl font-bold text-inkteal mt-8 mb-1">{children}</h2>;
}

export function TermsConditions() {
  return (
    <LegalLayout title="Terms & Conditions">
      <p className="text-inkteal/50">Effective Date: October 2025</p>
      <p>By placing an order on https://{DOMAIN}, you agree to the Terms and Conditions described below. Please read carefully before purchase.</p>
      <p>Please note that this purchase is a one-time payment only. It does not renew automatically and does not constitute a subscription.</p>
      <H>Products and Pricing</H>
      <p>All pricing, promotions, and product offers are displayed directly on our Shop Page. Please refer to the Shop section of the website for the most up-to-date information on product availability, pricing, and special offers. Product photos are illustrative; colors may differ slightly due to screen settings and specifications may vary slightly between batches.</p>
      <H>Product Use &amp; Safety</H>
      <p>Our products are gaming accessories. Please follow the setup and care instructions provided, unplug any powered item before cleaning, and discontinue use of any item that becomes worn or damaged. Magic Gaming Accessories is not responsible for misuse of products.</p>
      <H>Shipping Policy</H>
      <p>Orders are processed within one (1) business day and typically arrive in 5–7 business days for U.S. shipments, and 7–14 business days for international orders, depending on destination and courier availability.</p>
      <H>Refund Policy</H>
      <p>To request a refund, contact customer service within 30 days of receiving your order to obtain an RMA number. Products must be returned within 30 days of receipt in their original condition. Return shipping costs are the responsibility of the customer. Refunds are processed within 5–7 business days after inspection.</p>
      <H>Return Address</H>
      <p>{RETURN}</p>
      <H>Contact</H>
      <p>{PHONE}<br />{EMAIL}</p>
      <H>Disclaimer and Limitation of Liability</H>
      <p>All information on this website is for general informational purposes only. https://{DOMAIN} shall not be liable for indirect or consequential damages beyond the total purchase price of the order.</p>
      <H>Governing Terms</H>
      <p>We reserve the right to update these Terms at any time without prior notice. Continued use of this site implies acceptance of the current version. These Terms are governed by the laws of the Commonwealth of Pennsylvania, United States.</p>
    </LegalLayout>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy">
      <p className="text-inkteal/50">Effective Date: October 2025</p>
      <p>This Privacy Policy explains how {DOMAIN} ("Website") collects, uses, and protects your information. By using the Website, you agree to this Policy. This Policy may be updated at any time; continued use means you accept the current version.</p>
      <H>Information We Collect</H>
      <p>You provide: name, email, phone, billing/shipping address, order details, payment info (processed by our payment partners), support messages. Automatic data: IP address, device/browser, pages viewed, timestamps, referral URLs, and general location. Cookies &amp; similar tech: to operate the site, remember preferences, analyze traffic, and measure marketing.</p>
      <H>How We Use Information</H>
      <p>Process and deliver orders, provide support, send service notices. Improve Website performance, prevent fraud, and secure transactions. (With your consent where required) send offers or updates. You can opt out anytime.</p>
      <H>Sharing of Information</H>
      <p>Service providers: payment processing, fulfillment/shipping, email, analytics, customer support who act on our behalf. Fraud prevention/Legal: to protect our rights, comply with law, or respond to lawful requests. We never sell your personal information to third parties.</p>
      <H>Cookies &amp; Analytics</H>
      <p>We use cookies, pixels, and analytics tools to understand usage and improve performance. You can control cookies in your browser; some features may not function without them.</p>
      <H>Your Rights — GDPR (EEA Residents)</H>
      <p>If you are located in the European Economic Area, you have the right to access, rectify, erase, restrict, or object to the processing of your personal data, and the right to data portability. You may withdraw consent at any time and lodge a complaint with your local supervisory authority. To exercise these rights, contact us at {EMAIL}.</p>
      <H>Your Rights — CCPA (California Residents)</H>
      <p>If you are a California resident, you have the right to know what personal information we collect, the right to request deletion, the right to opt out of the sale of personal information, and the right not to be discriminated against for exercising these rights. We never sell personal information to third parties. To exercise your rights, contact us at {EMAIL}.</p>
      <H>Children’s Privacy</H>
      <p>Children under 16 — this service is not intended for anyone under the age of 16. We do not knowingly collect data from children.</p>
      <H>Data Security &amp; Retention</H>
      <p>We use reasonable administrative, technical, and physical safeguards. No method is 100% secure. We keep data only as long as necessary for the purposes described or as required by law.</p>
      <H>International Transfers</H>
      <p>Your information may be processed in countries other than where you reside. By using the Website, you consent to such transfers subject to appropriate safeguards.</p>
      <H>Contact</H>
      <p>Email: {EMAIL}<br />Phone: {PHONE}</p>
    </LegalLayout>
  );
}

export function ReturnPolicy() {
  return (
    <LegalLayout title="Return Policy">
      <H>How to Start a Return</H>
      <p>Contact Customer Support within 30 days of receiving your order:<br />Email: {EMAIL}<br />Phone: {PHONE}</p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Request an RMA (Return Merchandise Authorization) number.</li>
        <li>You will receive a prepaid return label. Print and affix it to your package.</li>
        <li>Clearly write the RMA number on the outside of the package.</li>
        <li>Send the product back to the address below within 30 days of receipt in its original condition and packaging.</li>
      </ol>
      <H>Return Address</H>
      <p>{RETURN}</p>
      <H>Refunds</H>
      <ul className="list-disc pl-6 space-y-2">
        <li>Once received and verified, a refund will be issued to your original payment method.</li>
        <li>Refunds typically post within 3–5 business days, depending on your bank.</li>
      </ul>
    </LegalLayout>
  );
}

export function RefundPolicy() {
  return (
    <LegalLayout title="Refund Policy">
      <p>We accept Visa, MasterCard, American Express and Discover. Payment can only be made using a credit or debit card. Payment is deducted upon order confirmation, and you will not be charged an amount exceeding what you approved at checkout.</p>
      <p>You are entitled to a 30-day refund policy. This period begins from the date you receive your order. You may return a product within 30 days of receiving it, provided it is in the same condition as received and in its original packaging.</p>
      <p>If you wish to return one or more purchased products, please contact us:<br />Phone: {PHONE}<br />Email: {EMAIL} (we reply within 24 hours)</p>
    </LegalLayout>
  );
}

export function ShippingPolicy() {
  return (
    <LegalLayout title="Shipping Policy">
      <H>When can I expect to receive my shipment?</H>
      <p>Orders are processed within 1–2 business days and typically shipped within 5–14 business days.</p>
      <H>How can I track my order?</H>
      <p>A tracking number will be sent to you by email once your order has shipped.</p>
      <H>How can I change my shipping address?</H>
      <p>Address changes are only accepted until 11:00 PM (PDT) on the same day the order is placed. Please contact us at {EMAIL} for assistance.</p>
      <H>Can I ship to a different address than my billing address?</H>
      <p>Yes, alternate delivery addresses are accepted.</p>
      <H>How is my order shipped?</H>
      <p>Depending on your location and current delivery conditions, our system automatically selects the best and fastest carrier to expedite delivery. Orders generally arrive within 5–7 business days after shipment. Shipments are not dispatched on weekends or public holidays.</p>
    </LegalLayout>
  );
}

export function TermsOfPurchase() {
  return (
    <LegalLayout title="Terms of Purchase">
      <p>These Terms of Purchase ("Terms") govern your purchases of products and services available through {DOMAIN} (the "Website"). By purchasing or using any product through this Website, you agree to these Terms as well as the Privacy Policy and Terms &amp; Conditions available on the site.</p>
      <p>Please note that this purchase is a one-time payment only. It does not renew automatically and does not constitute a subscription.</p>
      <H>General</H>
      <p>By placing an order, you confirm that you are at least 18 years of age, capable of entering into a legally binding agreement, and that all information you provide is accurate and complete. All purchases must comply with the applicable laws and regulations of your jurisdiction.</p>
      <H>Order Processing</H>
      <p>Orders are typically processed within 1–2 business days and shipped within 3–5 business days after confirmation. In case of delays or stock shortages, you will be notified via email.</p>
      <H>Product Descriptions</H>
      <p>We aim to provide accurate and updated product information, though descriptions may contain errors or inaccuracies. Colors may differ slightly due to screen settings and specifications may vary slightly. If you receive a product not as described, your sole remedy is to return it as outlined in the Refund Policy.</p>
      <H>Pricing</H>
      <p>Prices are displayed in USD and may change without notice. If a pricing error occurs, your order may be cancelled and you will be notified.</p>
      <H>Availability</H>
      <p>Product availability is subject to change. Estimated delivery times depend on your location and current logistics conditions. Orders are fulfilled from regional warehouses depending on inventory.</p>
      <H>Taxes &amp; Customs</H>
      <p>You are responsible for any local taxes, VAT, or import duties applicable in your country of delivery.</p>
      <H>Dispute Resolution</H>
      <p>For any dispute, please contact our support team first:<br />Email: {EMAIL}<br />Phone: {PHONE}</p>
      <p>We will investigate and aim to resolve issues within 30 days. If resolution is not reached, you may escalate through an independent mediator or arbitration. These Terms are governed by the laws of the Commonwealth of Pennsylvania, United States. All disputes will be handled confidentially and fairly.</p>
    </LegalLayout>
  );
}
