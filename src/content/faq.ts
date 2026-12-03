// FAQ from lalostylings.com/about/#faqs, cleaned: internal notes removed, phone unified.
// "[PENDIENTE CONFIRMAR CON LALO]" marks statements that contradict other policies and need confirmation.
// Each answer is a list of paragraphs; each paragraph is a list of lines.

export type FaqItem = { question: string; answer: string[][] };
export type FaqGroup = { title: string; items: FaqItem[] };

export const faqGroups: FaqGroup[] = [
  {
    "title": "ORDER & PAYMENT PROCESSING",
    "items": [
      {
        "question": "What forms of payment do you accept?",
        "answer": [
          [
            "LALO Stylings accepts a wide range of major credit cards, including Visa, MasterCard, American Express, and Discover. For added convenience, customers also have the option to utilize alternative payment portals such as Shop Pay or PayPal."
          ]
        ]
      },
      {
        "question": "Why was my order canceled without notice?",
        "answer": [
          [
            "LALO Stylings' platform is equipped to identify orders that may appear fraudulent. If an order is canceled within 48 hours without prior notification, it is typically due to potential fraudulent activity. Furthermore, LALO Stylings reserves the right to cancel an order in cases of pricing or listing errors, and customers will be notified of such cancellations via email."
          ]
        ]
      }
    ]
  },
  {
    "title": "PRODUCT & PACKAGING",
    "items": [
      {
        "question": "How long does it take for your jewelry to be made? When can I expect my order?",
        "answer": [
          [
            "All pieces from LALO Stylings are meticulously handcrafted in their studio located in Los Angeles, California. The creation of jewelry may take up to 1 week to complete, with an additional transit time of up to 1 week. Certain select styles might require up to 2 weeks for completion, and this will be clearly indicated on the respective product page. [PENDIENTE CONFIRMAR CON LALO] Should a customer require their order by a specific date, they are encouraged to note this date in the comments section during checkout or to send an email to support@lalostylings.com, or call (213) 431-3250, to inquire about expedited shipping options. LALO Stylings is committed to doing its utmost to accommodate such requests."
          ]
        ]
      },
      {
        "question": "Can I request a custom size if I don't see it as an option?",
        "answer": [
          [
            "If a specific ring size or necklace length is not readily available as an option on lalostylings.com, customers are invited to reach out and submit a request. The LALO Stylings team will exert its best efforts to accommodate such requests and will confirm the feasibility of the customization. It is important to note that fees may be associated with custom sizing or resizing services. Items featured within the sale collection are sold as-is and cannot be modified or resized."
          ]
        ]
      },
      {
        "question": "What does \"made to order\" mean?",
        "answer": [
          [
            "The term \"made to order\" signifies that each piece of jewelry is crafted specifically for the individual customer. As all jewelry is handcrafted, these pieces can require up to 2-3 weeks for completion. [PENDIENTE CONFIRMAR CON LALO] Importantly, \"made to order\" does not imply that these pieces are final sale; customers retain the right to submit a return request if they are not satisfied with their purchase. However, specific exclusions apply: items with special sizing, sale items, custom engraving, and personalized letter pieces are considered final sale."
          ]
        ]
      },
      {
        "question": "Are the pictures online to scale?",
        "answer": [
          [
            "The pictures displayed on lalostylings.com are not necessarily to scale, though LALO Stylings endeavors to represent them as closely as possible to their actual size. For precise understanding, detailed dimensions for each piece are included in the descriptions on the respective product pages. Additionally, the brand strives to incorporate lifestyle shots of the pieces, allowing customers to view them worn on a model. For any specific questions regarding the size of a particular piece, customers are encouraged to contact LALO Stylings via email at support@lalostylings.com or by calling (213) 431-3250."
          ]
        ]
      },
      {
        "question": "What quality are the diamonds you use in your pieces?",
        "answer": [
          [
            "Generally, the diamonds incorporated into LALO Stylings' pieces range from G-H in color and VS-SI1 in clarity. This specification does not encompass styles found in the \"One of a Kind\" collection, which feature unique diamonds. For precise details regarding any specific piece, customers should refer to the information provided on the individual product pages."
          ]
        ]
      },
      {
        "question": "I lost one of my earrings. What can I do?",
        "answer": [
          [
            "Should a customer lose one of their earrings, they can reach out via email to support@lalostylings.com or by calling (213) 431-3250 to inquire about a replacement. If a replacement earring can be crafted, the LALO Stylings team will communicate the subsequent steps and the total cost associated with the replacement. Given that pieces are handcrafted, certain styles may exhibit slight variations in size. In some instances, LALO Stylings may request that the customer send the remaining mate to them to ensure a proper match for the new set. It is important to note that LALO Stylings does not cover any shipping fees associated with the replacement service."
          ]
        ]
      },
      {
        "question": "Can I trade in or customize my old LALO Stylings jewelry?",
        "answer": [
          [
            "At this time, LALO Stylings does not operate a trade-in program and is unable to rework or customize existing LALO Stylings pieces."
          ]
        ]
      },
      {
        "question": "Can you use my personal gemstones in a LALO Stylings design?",
        "answer": [
          [
            "No, LALO Stylings cannot incorporate personal diamonds or any other gemstones provided by customers into their existing designs."
          ]
        ]
      },
      {
        "question": "How is your jewelry packaged?",
        "answer": [
          [
            "LALO Stylings offers customers two distinct packaging options at checkout: Premium Branded Packaging or Eco-Conscious Basic Packaging. The Premium Branded Packaging includes a LALO Stylings suede jewelry pouch nestled inside a LALO Stylings branded box, enveloped in tissue paper. If an order contains multiple items and the customer does not specify that each item requires its own box, more than one piece may be placed in a single box at the discretion of LALO Stylings, depending on the size of the items. To specify how items should be shipped, customers should enter their requests in the comments section during checkout or communicate them via email to support@lalostylings.com or by calling (213) 431-3250. The Eco-Conscious Basic Packaging, a minimalist alternative, ensures jewelry arrives securely inside a LALO Stylings pouch with tissue for protection. This option is designed to help reduce waste, and all paper components are fully recyclable."
          ]
        ]
      }
    ]
  },
  {
    "title": "PRIVACY",
    "items": [
      {
        "question": "What is your privacy policy?",
        "answer": [
          [
            "LALO Stylings is committed to not selling, sharing, or trading any information provided by customers with a third party. Any information collected is utilized solely to enhance the shopping experience and to inform customers via email about promotions and upcoming sales. Should customers prefer not to receive these emails, they have the option to opt out by adjusting their Email Notifications status. This can be done by logging into their account on lalostylings.com, navigating to \"MY ACCOUNT,\" clicking on \"Subscribe or unsubscribe from newsletters\" (located under Email Notifications), unchecking the relevant box, and then clicking \"UPDATE\". [PENDIENTE CONFIRMAR CON LALO]"
          ]
        ]
      },
      {
        "question": "Is my transaction safe?",
        "answer": [
          [
            "All order information transmitted to lalostylings.com is encrypted. LALO Stylings safeguards online transactions by employing Secure Sockets Layer (SSL) technology."
          ]
        ]
      }
    ]
  }
];
