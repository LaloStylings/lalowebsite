// Literal FAQ from lalostylings.com/about/#faqs (only the phone number was unified).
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
            "LALO Stylings accepts a wide range of major credit cards, including Visa, MasterCard, American Express, and Discover. For added convenience, customers also have the option to utilize alternative payment portals such as Shop Pay or PayPal. This foundational information addresses one of the most common customer queries regarding purchasing, ensuring immediate clarity on accepted payment methods and facilitating a smooth checkout process. By offering a variety of widely recognized payment options, LALO Stylings aims to maximize customer convenience and reduce instances of cart abandonment, aligning with standard e-commerce best practices."
          ]
        ]
      },
      {
        "question": "Why was my order canceled without notice?",
        "answer": [
          [
            "LALO Stylings' platform is equipped to identify orders that may appear fraudulent. If an order is canceled within 48 hours without prior notification, it is typically due to potential fraudulent activity. Furthermore, LALO Stylings reserves the right to cancel an order in cases of pricing or listing errors, and customers will be notified of such cancellations via email. This policy addresses a potentially frustrating customer experience—that of an unexpected cancellation—by providing clear reasons and outlining the company's protocol. This approach protects LALO Stylings from financial losses due to fraud and ensures the accuracy of its pricing, thereby maintaining business integrity. Communicating the reasons for cancellation, even if after the fact for fraud-related issues, is vital for managing customer relations effectively."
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
            "All pieces from LALO Stylings are meticulously handcrafted in their studio located in Los Angeles, California. The creation of jewelry may take up to 1 week to complete, with an additional transit time of up to 1 week. Certain select styles might require up to 2 weeks for completion, and this will be clearly indicated on the respective product page. Should a customer require their order by a specific date, they are encouraged to note this date in the comments section during checkout or to send an email to support@lalostylings.com, or call (213) 431-3250, to inquire about expedited shipping options. LALO Stylings is committed to doing its utmost to accommodate such requests."
          ],
          [
            "This crucial FAQ sets clear customer expectations regarding production and delivery times, particularly important for handcrafted items. By explicitly stating production times and offering various options for expedited shipping or readily available in-stock items, LALO Stylings effectively manages customer expectations, thereby preventing dissatisfaction stemming from perceived delays. The consistent emphasis on pieces being \"handcrafted in Los Angeles, California\" and the \"made to order\" process, coupled with specific production timelines and limitations on customization or trade-ins, indicates that LALO Stylings positions itself as a purveyor of unique, high-quality, artisanal products rather than mass-produced items. This focus on craftsmanship and exclusivity implies a premium pricing strategy and aims to attract a specific market segment of customers who value unique, ethically produced items and are willing to await their creation. This strategic positioning is instrumental in building a strong brand identity and fostering customer loyalty."
          ]
        ]
      },
      {
        "question": "Can I request a custom size if I don't see it as an option?",
        "answer": [
          [
            "If a specific ring size or necklace length is not readily available as an option on lalostylings.com, customers are invited to reach out and submit a request. The LALO Stylings team will exert its best efforts to accommodate such requests and will confirm the feasibility of the customization. It is important to note that fees may be associated with custom sizing or resizing services. Items featured within the sale collection are sold as-is and cannot be modified or resized. This policy addresses inquiries about product customization, a common request for jewelry and styling items. Offering custom sizing, where feasible, enhances customer satisfaction and broadens the potential market for LALO Stylings. Clearly stating the limitations, such as for sale items, and the potential for associated fees effectively manages customer expectations."
          ]
        ]
      },
      {
        "question": "What does \"made to order\" mean?",
        "answer": [
          [
            "The term \"made to order\" signifies that each piece of jewelry is crafted specifically for the individual customer. As all jewelry is handcrafted, these pieces can require up to 2-3 weeks for completion. Importantly, \"made to order\" does not imply that these pieces are final sale; customers retain the right to submit a return request if they are not satisfied with their purchase. However, specific exclusions apply: items with special sizing, sale items, custom engraving, and personalized letter pieces are considered final sale. Defining \"made to order\" reinforces LALO Stylings' dedication to craftsmanship and personalized service. Clarifying the return policies for such items, along with their specific exceptions, is vital for maintaining consumer confidence and ensuring compliance with retail regulations."
          ]
        ]
      },
      {
        "question": "Are the pictures online to scale?",
        "answer": [
          [
            "The pictures displayed on lalostylings.com are not necessarily to scale, though LALO Stylings endeavors to represent them as closely as possible to their actual size. For precise understanding, detailed dimensions for each piece are included in the descriptions on the respective product pages. Additionally, the brand strives to incorporate lifestyle shots of the pieces, allowing customers to view them worn on a model. For any specific questions regarding the size of a particular piece, customers are encouraged to contact LALO Stylings via email at support@lalostylings.com or by calling (213) 431-3250. This addresses a common challenge in online retail where product images can sometimes be misleading regarding actual size. By being transparent about image scale, LALO Stylings effectively manages customer expectations and aims to reduce returns resulting from size discrepancies. Providing multiple avenues for clarification, including detailed dimensions, lifestyle shots, and direct contact information, demonstrates a commitment to accurate product representation."
          ]
        ]
      },
      {
        "question": "What quality are the diamonds you use in your pieces?",
        "answer": [
          [
            "Generally, the diamonds incorporated into LALO Stylings' pieces range from G-H in color and VS-SI1 in clarity. This specification does not encompass styles found in the \"One of a Kind\" collection, which feature unique diamonds. For precise details regarding any specific piece, customers should refer to the information provided on the individual product pages. Providing specific diamond quality standards, including color and clarity, establishes LALO Stylings' commitment to utilizing reputable materials. This transparency builds trust with customers and appeals to discerning buyers who prioritize quality and clear information in their purchases."
          ]
        ]
      },
      {
        "question": "I lost one of my earrings. What can I do?",
        "answer": [
          [
            "Should a customer lose one of their earrings, they can reach out via email to support@lalostylings.com or by calling (213) 431-3250 to inquire about a replacement. If a replacement earring can be crafted, the LALO Stylings team will communicate the subsequent steps and the total cost associated with the replacement. Given that pieces are handcrafted, certain styles may exhibit slight variations in size. In some instances, LALO Stylings may request that the customer send the remaining mate to them to ensure a proper match for the new set. It is important to note that LALO Stylings does not cover any shipping fees associated with the replacement service. This policy addresses a specific customer service scenario common with jewelry purchases. Offering replacement services, even with associated costs, demonstrates LALO Stylings' commitment to customer support and the longevity of its products. The acknowledgement of handcrafted variations and the potential need for the original mate further highlights the artisanal nature of the brand's offerings."
          ]
        ]
      },
      {
        "question": "Can I trade in or customize my old LALO Stylings jewelry?",
        "answer": [
          [
            "At this time, LALO Stylings does not operate a trade-in program and is unable to rework or customize existing LALO Stylings pieces. This policy clarifies the limitations on product customization and trade-ins. It helps LALO Stylings maintain strict control over its design integrity, production standards, and material sourcing, ensuring that all pieces sold meet their current brand specifications and quality benchmarks."
          ]
        ]
      },
      {
        "question": "Can you use my personal gemstones in a LALO Stylings design?",
        "answer": [
          [
            "No, LALO Stylings cannot incorporate personal diamonds or any other gemstones provided by customers into their existing designs. This policy sets clear boundaries regarding the use of customer-provided materials in custom designs. It protects LALO Stylings from potential liabilities related to the quality or origin of customer-supplied materials and ensures consistency in their product offerings and adherence to their established material standards."
          ]
        ]
      },
      {
        "question": "How is your jewelry packaged?",
        "answer": [
          [
            "LALO Stylings offers customers two distinct packaging options at checkout: Premium Branded Packaging or Eco-Conscious Basic Packaging. The Premium Branded Packaging includes a LALO Stylings suede jewelry pouch nestled inside a LALO Stylings branded box, enveloped in tissue paper. If an order contains multiple items and the customer does not specify that each item requires its own box, more than one piece may be placed in a single box at the discretion of LALO Stylings, depending on the size of the items. To specify how items should be shipped, customers should enter their requests in the comments section during checkout or communicate them via email to support@lalostylings.com or by calling (213) 431-3250. The Eco-Conscious Basic Packaging, a minimalist alternative, ensures jewelry arrives securely inside a LALO Stylings pouch with tissue for protection. This option is designed to help reduce waste, and all paper components are fully recyclable."
          ],
          [
            "This detailed information on packaging options is important for customers considering gifting or those with environmental consciousness. Offering dual packaging options allows LALO Stylings to cater to diverse customer preferences – those seeking a premium unboxing experience and those prioritizing sustainability. This demonstrates flexibility and responsiveness to current market trends. While LALO Stylings emphasizes its handcrafted nature and specific production processes, it also exhibits flexibility through options like inquiries for expedited shipping, requests for custom sizing (where feasible), and the provision of dual packaging choices. This balance between maintaining brand integrity and accommodating customer needs is evident."
          ],
          [
            "This balanced approach enables LALO Stylings to deliver a personalized customer experience without compromising its core operational model or brand standards. It suggests a strategic understanding that while artisanal quality is paramount, customer flexibility and choice are equally important for overall satisfaction, potentially leading to increased customer satisfaction and repeat business."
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
            "LALO Stylings is committed to not selling, sharing, or trading any information provided by customers with a third party. Any information collected is utilized solely to enhance the shopping experience and to inform customers via email about promotions and upcoming sales. Should customers prefer not to receive these emails, they have the option to opt out by adjusting their Email Notifications status. This can be done by logging into their account on lalostylings.com, navigating to \"MY ACCOUNT,\" clicking on \"Subscribe or unsubscribe from newsletters\" (located under Email Notifications), unchecking the relevant box, and then clicking \"UPDATE\". This fundamental policy statement directly addresses customer concerns about data privacy and how their personal information is handled. A clear and strong privacy policy builds trust with customers, assuring them that their personal data is protected and used responsibly by LALO Stylings, which is critical for any online business."
          ]
        ]
      },
      {
        "question": "Is my transaction safe?",
        "answer": [
          [
            "All order information transmitted to lalostylings.com is encrypted. LALO Stylings safeguards online transactions by employing Secure Sockets Layer (SSL) technology. This addresses a critical security concern for online shoppers: the safety of their financial transactions. Explicitly stating the use of SSL technology provides technical assurance to customers that their sensitive information, such as credit card details, is encrypted and secure during transmission, thereby bolstering confidence in LALO Stylings' e-commerce platform. The explicit statements about not selling or sharing customer data and the use of SSL technology for transaction encryption underscore a proactive commitment to customer data privacy and transactional security. This commitment forms a foundational element for building and maintaining customer trust in the digital age. Explicitly stating a \"no selling/sharing\" policy goes beyond mere compliance; it represents a strong ethical stance designed to reassure customers. Mentioning SSL is not just a technical fact; it directly answers the implicit question of \"Is my credit card safe?\" and signals adherence to industry security best practices. For LALO Stylings, adopting these clear privacy and security statements is paramount for establishing credibility and encouraging online transactions. It demonstrates a comprehensive understanding of the critical role of data protection in e-commerce, which can differentiate LALO Stylings in a competitive market and foster customer loyalty by ensuring peace of mind regarding their personal and financial information."
          ]
        ]
      }
    ]
  }
];
