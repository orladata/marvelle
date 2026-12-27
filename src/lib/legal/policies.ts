export type PolicyItem = {
  label?: string
  text: string
}

export type PolicyBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: PolicyItem[] }

export type PolicySection = {
  id: string
  heading: string
  blocks: PolicyBlock[]
}

export type PolicyDocument = {
  eyebrow: string
  title: string
  summary: string
  updated: string
  sections: PolicySection[]
  contactTitle: string
  contactNote: string
}

const LAST_UPDATED = '27 December 2026'

export const refundPolicy: PolicyDocument = {
  eyebrow: 'Legal',
  title: 'Refund Policy',
  summary:
    'Made to be used and loved — but if a formula is not right for you, this is how returns, refunds and damaged orders work at Marvelle.',
  updated: LAST_UPDATED,
  sections: [
    {
      id: 'returns',
      heading: 'Returns',
      blocks: [
        {
          type: 'paragraph',
          text: 'If a Marvelle formula is not right for you, you may request a return within 30 days of delivery, provided the product is at least 50% full.',
        },
        {
          type: 'paragraph',
          text: 'This policy applies to every purchase made through our online store and does not limit any rights you have under the consumer laws of your country.',
        },
      ],
    },
    {
      id: 'starting-a-return',
      heading: 'Starting a return',
      blocks: [
        {
          type: 'list',
          items: [
            {
              text: 'Email care@marvelle.com with your order number and the item you would like to return.',
            },
            {
              text: 'Once your return is approved, our client care team sends you a prepaid return label and packing instructions.',
            },
            {
              text: 'Pack the items securely, including the original packaging where possible. Returned products remain your responsibility until they reach our studio.',
            },
          ],
        },
      ],
    },
    {
      id: 'refunds',
      heading: 'Refunds',
      blocks: [
        {
          type: 'paragraph',
          text: 'When your return arrives at our Porto studio, we inspect the items and email you to confirm whether the refund is approved.',
        },
        {
          type: 'list',
          items: [
            {
              text: 'Approved refunds are issued to your original payment method within 5 business days of receipt.',
            },
            {
              text: 'Your bank or payment provider may take a further 5–10 business days to post the funds to your account.',
            },
            {
              text: 'Original shipping charges, if any, are non-refundable. When you use the prepaid label we provide, there is no return shipping cost to you.',
            },
          ],
        },
      ],
    },
    {
      id: 'damaged-or-incorrect-orders',
      heading: 'Damaged or incorrect orders',
      blocks: [
        {
          type: 'paragraph',
          text: 'If your order arrives damaged, or you receive an item you did not order, email care@marvelle.com within 48 hours of delivery with your order number and photographs of the item and packaging. We will arrange a replacement or a full refund, including any shipping charges, at no cost to you.',
        },
      ],
    },
    {
      id: 'exchanges',
      heading: 'Exchanges',
      blocks: [
        {
          type: 'paragraph',
          text: 'We do not process direct exchanges, as we cannot hold stock for a replacement. If you would like a different formula or shade, return the original item for a refund and place a new order.',
        },
      ],
    },
    {
      id: 'items-that-cannot-be-returned',
      heading: 'Items that cannot be returned',
      blocks: [
        {
          type: 'list',
          items: [
            { text: 'Gift cards.' },
            { text: 'Products that are more than 50% used, unless they are faulty.' },
            { text: 'Products marked as final sale.' },
            { text: 'Items returned without prior approval.' },
          ],
        },
      ],
    },
    {
      id: 'faulty-products-and-statutory-rights',
      heading: 'Faulty products and statutory rights',
      blocks: [
        {
          type: 'paragraph',
          text: 'If a product is faulty or not as described, you are entitled to a remedy under applicable consumer law. Customers in the European Union also have a 14-day right of withdrawal from the day of delivery; to exercise it, email care@marvelle.com before the 14-day period ends.',
        },
        {
          type: 'paragraph',
          text: 'Returns should be sent to Marvelle, Rua de Miragaia 24, 4050-387 Porto, Portugal.',
        },
      ],
    },
  ],
  contactTitle: 'Questions about a return?',
  contactNote:
    'Our client care team replies Monday to Friday, 9:00–18:00 WEST, usually within one business day.',
}

export const privacyPolicy: PolicyDocument = {
  eyebrow: 'Legal',
  title: 'Privacy Policy',
  summary:
    'What personal information Marvelle collects, why we collect it, who we share it with, and the rights you have over it.',
  updated: LAST_UPDATED,
  sections: [
    {
      id: 'who-we-are',
      heading: 'Who we are',
      blocks: [
        {
          type: 'paragraph',
          text: 'Marvelle is a beauty house based at Rua de Miragaia 24, 4050-387 Porto, Portugal. For the purposes of data protection law, Marvelle is the controller of the personal information described in this policy.',
        },
        {
          type: 'paragraph',
          text: 'Our store runs on Shopify, which processes orders, payments and hosting on our behalf, alongside the other providers listed below.',
        },
      ],
    },
    {
      id: 'information-we-collect',
      heading: 'Information we collect',
      blocks: [
        {
          type: 'paragraph',
          text: 'Depending on how you interact with us, we may collect the following categories of personal information:',
        },
        {
          type: 'list',
          items: [
            {
              label: 'Order details',
              text: 'your name, email address, shipping and billing address, phone number, and the items you buy, return or exchange.',
            },
            {
              label: 'Payment information',
              text: 'payments are processed by our payment providers. We do not store full card or bank details; we receive confirmation that payment was made and what you purchased.',
            },
            {
              label: 'Account information',
              text: 'your email address, password and preferences if you choose to create a client account.',
            },
            {
              label: 'Communications',
              text: 'what you send us when you contact client care, including your order number.',
            },
            {
              label: 'Newsletter details',
              text: 'your email address when you subscribe to Letters from the laboratory.',
            },
            {
              label: 'Device and usage information',
              text: 'IP address, browser type, device identifiers, pages viewed and referring sites, collected through cookies and similar technologies.',
            },
          ],
        },
      ],
    },
    {
      id: 'how-we-use-your-information',
      heading: 'How we use your information',
      blocks: [
        {
          type: 'list',
          items: [
            {
              label: 'Orders',
              text: 'to process orders, take payment, arrange delivery, handle returns and refunds, and send order-related messages.',
            },
            {
              label: 'Client care',
              text: 'to answer your questions and put things right when something is not as it should be.',
            },
            {
              label: 'Newsletter',
              text: 'to send Letters from the laboratory when you have asked us to. Every email includes an unsubscribe link, and you can opt out at any time.',
            },
            {
              label: 'Store improvement',
              text: 'to understand how our site is used so we can make it clearer and better.',
            },
            {
              label: 'Security',
              text: 'to detect and prevent fraud, and to keep our store and your account secure.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'We rely on the performance of our contract with you to fulfil orders, our legitimate interests to secure and improve our store, your consent for newsletters and non-essential cookies, and legal obligations where these apply.',
        },
      ],
    },
    {
      id: 'sharing-your-information',
      heading: 'Sharing your information',
      blocks: [
        {
          type: 'paragraph',
          text: 'We never sell your personal information. We share it only with providers that help us run the store:',
        },
        {
          type: 'list',
          items: [
            {
              label: 'Shopify',
              text: 'our e-commerce platform, which hosts the store, runs checkout and provides fraud-prevention tools.',
            },
            {
              label: 'Payment providers',
              text: 'to authorise, process and refund payments.',
            },
            {
              label: 'Shipping partners',
              text: 'to deliver your order and handle returns.',
            },
            {
              label: 'Email and analytics providers',
              text: 'to send the newsletter you asked for and to measure how the site is used.',
            },
            {
              label: 'Professional advisers and authorities',
              text: 'where necessary to comply with the law or protect our rights.',
            },
          ],
        },
      ],
    },
    {
      id: 'international-transfers',
      heading: 'International transfers',
      blocks: [
        {
          type: 'paragraph',
          text: 'Some of our providers process data outside the European Economic Area, including in the United States. Where that happens, we rely on appropriate safeguards such as the European Commission\u2019s Standard Contractual Clauses, and we only work with providers that apply equivalent protection.',
        },
      ],
    },
    {
      id: 'how-long-we-keep-information',
      heading: 'How long we keep information',
      blocks: [
        {
          type: 'paragraph',
          text: 'We keep personal information only for as long as we need it for the purposes described in this policy. Order and tax records are kept for the period required by accounting and tax law. Newsletter details are kept until you unsubscribe. You can ask us to delete your account at any time.',
        },
      ],
    },
    {
      id: 'cookies',
      heading: 'Cookies',
      blocks: [
        {
          type: 'paragraph',
          text: 'We use strictly necessary cookies to keep your bag, cart and checkout working. With your permission, we also use analytics and marketing cookies to understand how the site is used and to improve our formulas and our communications.',
        },
        {
          type: 'paragraph',
          text: 'You can manage or delete cookies at any time through your browser settings.',
        },
      ],
    },
    {
      id: 'your-rights',
      heading: 'Your rights',
      blocks: [
        {
          type: 'paragraph',
          text: 'Depending on where you live, you may have the right to access the personal information we hold about you, to correct it, to delete it, to receive a copy in a portable format, to object to or restrict certain processing, and to withdraw consent at any time.',
        },
        {
          type: 'paragraph',
          text: 'To exercise any of these rights, email care@marvelle.com. You also have the right to complain to your local data protection authority — in Portugal, the Comissão Nacional de Proteção de Dados (CNPD).',
        },
      ],
    },
    {
      id: 'changes-to-this-policy',
      heading: 'Changes to this policy',
      blocks: [
        {
          type: 'paragraph',
          text: 'We may update this policy from time to time. When we do, we change the date at the top of this page and, where a change is significant, tell you by email or with a notice on the site.',
        },
      ],
    },
  ],
  contactTitle: 'Questions about your data?',
  contactNote:
    'To exercise your rights or ask a question about your personal information, email us. We reply within one business day, and within 30 days for formal data requests.',
}

export const termsOfService: PolicyDocument = {
  eyebrow: 'Legal',
  title: 'Terms of Service',
  summary:
    'The terms that apply when you browse the Marvelle online store, create a client account or place an order with us.',
  updated: LAST_UPDATED,
  sections: [
    {
      id: 'about-these-terms',
      heading: 'About these terms',
      blocks: [
        {
          type: 'paragraph',
          text: 'These terms govern your use of the Marvelle online store and your purchase of Marvelle products through it. Please read them carefully before you place an order.',
        },
        {
          type: 'paragraph',
          text: 'Marvelle is a beauty house operating from Rua de Miragaia 24, 4050-387 Porto, Portugal. By using our store or placing an order, you agree to these terms. Where the consumer law of your country gives you rights that go further than these terms, those rights always apply.',
        },
      ],
    },
    {
      id: 'using-our-store',
      heading: 'Using our store',
      blocks: [
        {
          type: 'paragraph',
          text: 'You may browse our store for personal, non-commercial use. To place an order you must be at least 18 years old, or have the consent of a parent or guardian, and give us accurate contact and delivery details.',
        },
        {
          type: 'paragraph',
          text: 'Please do not misuse the store — for example by placing false orders, attempting to interfere with the site, or copying its content without our written consent.',
        },
      ],
    },
    {
      id: 'orders-and-acceptance',
      heading: 'Orders and acceptance',
      blocks: [
        {
          type: 'paragraph',
          text: 'An order is an offer to buy. After you place it, we email you an order confirmation. A contract is formed only when we dispatch your items; until then we may decline or cancel an order — for instance if a product is out of stock, a price was clearly shown in error, or we suspect fraud. If we cancel an order after payment, we refund you in full.',
        },
        {
          type: 'paragraph',
          text: 'Product images are styled photographs. Colours may appear differently on your screen, and packaging may vary slightly from batch to batch.',
        },
      ],
    },
    {
      id: 'prices-and-payment',
      heading: 'Prices, payment and taxes',
      blocks: [
        {
          type: 'paragraph',
          text: 'Prices are shown in the currency selected on our store and include VAT where applicable. Orders shipped within the European Union include duties, and orders to the UK are sent delivered duty paid, so there is nothing to pay on arrival.',
        },
        {
          type: 'list',
          items: [
            {
              text: 'Payment is processed at checkout by Shopify and our payment providers. We do not store full card details.',
            },
            {
              text: 'If you pay in a currency other than your own, your bank may apply an exchange rate and a transaction fee.',
            },
            {
              text: 'We may change prices and promotions at any time, but the price that applies to your order is the one shown when you place it.',
            },
          ],
        },
      ],
    },
    {
      id: 'shipping-and-delivery',
      heading: 'Shipping and delivery',
      blocks: [
        {
          type: 'paragraph',
          text: 'Delivery estimates are set out on our Client Care page. Estimates are counted in business days and are not guaranteed. If your order is delayed beyond a reasonable time, we will tell you as soon as we can and you may cancel the affected items for a full refund.',
        },
        {
          type: 'paragraph',
          text: 'Risk in the products passes to you when they are delivered to the address you gave us.',
        },
      ],
    },
    {
      id: 'returns-and-refunds',
      heading: 'Returns, refunds and cancellation',
      blocks: [
        {
          type: 'paragraph',
          text: 'Our Refund Policy explains how to return products, request a refund and what to do if an order arrives damaged. It forms part of these terms. If you are a consumer in the European Union, you also have a 14-day right of withdrawal from the day of delivery, as described in the Refund Policy.',
        },
        {
          type: 'paragraph',
          text: 'Nothing in these terms affects your statutory rights as a consumer.',
        },
      ],
    },
    {
      id: 'client-accounts',
      heading: 'Client accounts',
      blocks: [
        {
          type: 'paragraph',
          text: 'If you create a client account, you are responsible for keeping your password confidential and for activity that happens under your account. Please tell us straight away at care@marvelle.com if you believe your account has been used without your permission.',
        },
        {
          type: 'paragraph',
          text: 'You can ask us to close your account at any time.',
        },
      ],
    },
    {
      id: 'product-information-and-use',
      heading: 'Product information and use',
      blocks: [
        {
          type: 'paragraph',
          text: 'Our formulas are cosmetics, not medicines. Information on this store, including ingredients, directions and benefits, is provided for general information and is not medical advice.',
        },
        {
          type: 'paragraph',
          text: 'Always read the packaging and patch-test new products. Stop using a product if irritation occurs and speak to a qualified professional if it persists. We may update formulations and packaging from time to time, so always check the packaging of the product you received for the current ingredient list.',
        },
      ],
    },
    {
      id: 'intellectual-property',
      heading: 'Intellectual property',
      blocks: [
        {
          type: 'paragraph',
          text: 'All content on this store — text, photographs, illustrations, formulas, brand names, logos and the look of the site — belongs to Marvelle or its licensors. You may view and print pages for your own personal, non-commercial use. Any other use requires our written permission.',
        },
      ],
    },
    {
      id: 'third-party-services',
      heading: 'Third-party links and services',
      blocks: [
        {
          type: 'paragraph',
          text: 'Our store runs on Shopify, and we may link to third-party websites or tools such as payment providers or social platforms. We are not responsible for their content or their practices, and using them is subject to their own terms and privacy policies.',
        },
      ],
    },
    {
      id: 'our-liability',
      heading: 'Our liability',
      blocks: [
        {
          type: 'paragraph',
          text: 'We are responsible for foreseeable loss and damage caused by us. We are not responsible for loss that was not foreseeable when the contract was made, or for business losses such as loss of profit, when our products are bought for personal use.',
        },
        {
          type: 'paragraph',
          text: 'Nothing in these terms excludes or limits our liability for death or personal injury caused by our negligence, for fraud, or for anything else that cannot be limited or excluded by law.',
        },
      ],
    },
    {
      id: 'events-beyond-our-control',
      heading: 'Events beyond our control',
      blocks: [
        {
          type: 'paragraph',
          text: 'Sometimes deliveries, launches or order processing are affected by events outside our reasonable control, such as severe weather, strikes or carrier disruptions. We will explain the impact to you and do what we reasonably can to reduce it. If the delay is substantial, you may cancel the affected order for a full refund.',
        },
      ],
    },
    {
      id: 'changes-to-these-terms',
      heading: 'Changes to these terms',
      blocks: [
        {
          type: 'paragraph',
          text: 'We may update these terms from time to time. When we do, we change the date at the top of this page. The terms that apply to your purchase are the ones published when you placed your order, except where a change is required by law.',
        },
      ],
    },
    {
      id: 'governing-law-and-disputes',
      heading: 'Governing law and disputes',
      blocks: [
        {
          type: 'paragraph',
          text: 'These terms are governed by the law of Portugal. If you are a consumer, you keep the protection of the mandatory laws of the country where you live, and you may bring a dispute before the courts of your own country.',
        },
        {
          type: 'paragraph',
          text: 'If something goes wrong, please contact us first at care@marvelle.com — most questions can be resolved quickly by our client care team.',
        },
      ],
    },
  ],
  contactTitle: 'Questions about these terms?',
  contactNote:
    'Our client care team can help with anything related to these terms, your order or your account. We reply Monday to Friday, 9:00–18:00 WEST, usually within one business day.',
}
