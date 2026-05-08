export default function RequirementSection() {
  const topCards = [
    {
      icon: "/img/graduated.png",
      title: "ថ្នាក់បរិញ្ញាបត្រ",
      desc: [
        "- បេក្ខជនត្រូវបញ្ចប់មធ្យមសិក្សាទុតិយភូមិ",
        "- បេក្ខជនត្រូវប្រឡងជាប់ ឬមានសញ្ញាបត្រសមមូល",
      ],
      backTitle: "ព័ត៌មានបន្ថែម",
      backDesc: [
        "សម្រាប់សិស្សដែលចង់បន្តការសិក្សាកម្រិតឧត្តមសិក្សា។",
        "ត្រូវមានឯកសារសិក្សាត្រឹមត្រូវ។",
      ],
    },
    {
      icon: "/img/reading.png",
      title: "ថ្នាក់សញ្ញាបត្រ",
      desc: [
        "- បញ្ចប់ការសិក្សាមធ្យមសិក្សា",
        "- មានចំណង់ចំណូលចិត្តលើជំនាញបច្ចេកទេស",
        "- មានឯកសារត្រឹមត្រូវ",
      ],
      backTitle: "ព័ត៌មានបន្ថែម",
      backDesc: [
        "សម្រាប់អ្នកចង់រៀនជំនាញបច្ចេកទេស។",
        "ផ្តោតលើការអនុវត្តជាក់ស្តែង។",
      ],
    },
    {
      icon: "/img/online-test.png",
      title: "ថ្នាក់បណ្ដុះបណ្ដាលខ្លី",
      desc: ["(សិក្សារយៈពេល ពី ១ខែ-១ឆ្នាំ)"],
      backTitle: "ព័ត៌មានបន្ថែម",
      backDesc: [
        "សិក្សារយៈពេលខ្លី និងអាចអនុវត្តការងារបានលឿន។",
        "សមស្របសម្រាប់អ្នកចង់បង្កើនជំនាញថ្មី។",
      ],
    },
    {
      icon: "/img/certificate.png",
      title: "ថ្នាក់ត្រៀមប្រឡងកម្រិតជំនាញ៖ C1, C2, C3",
      desc: ["(ការប្រឡងត្រូវការ ១០០%)"],
      red: true,
      backTitle: "ព័ត៌មានបន្ថែម",
      backDesc: [
        "ត្រៀមប្រឡងវាយតម្លៃកម្រិតជំនាញ។",
        "ត្រូវមានការចូលរួម និងអនុវត្តពេញលេញ។",
      ],
    },
  ];

  const skills = [
    {
      icon: "/img/electricity.png",
      title: "វិទ្យុបញ្ជូនអគ្គិសនី",
      backDesc: "This skill focuses on electrical transmission.",
    },
    {
      icon: "/img/neural.png",
      title: "វិទ្យាសាស្រ្តកុំព្យូទ័រ",
      backDesc: "This skill focuses on computer science and programming.",
    },
    {
      icon: "/img/engineering.png",
      title: "វិស្វកម្មមេកានិក",
      backDesc: "This skill involves mechanical engineering techniques.",
    },
    {
      icon: "/img/optics.png",
      title: "វិទ្យាសាស្រ្តអុបទិក",
      backDesc: "This skill deals with optics and light science.",
    },
    {
      icon: "/img/civil-engineering.png",
      title: "វិស្វកម្មសំណង់ស៊ីវិល និងស្ថាបត្យកម្ម",
      backDesc:
        "This skill is about civil and structural engineering techniques.",
    },
    {
      icon: "/img/communication.png",
      title: "វិស្វកម្មអេឡិចត្រូនិក និងទូរគមនាគមន៍",
      backDesc:
        "This skill focuses on electronics and communication engineering.",
    },
    {
      icon: "/img/factory.png",
      title: "វិស្វកម្មមេកានិក និងរថយន្ត",
      backDesc: "This skill is related to mechanics and vehicle engineering.",
    },
    {
      icon: "/img/luxury.png",
      title: "សេវាកម្មសណ្ឋាគារ និងបដិសណ្ឋារកិច្ច",
      backDesc:
        "This skill focuses on hospitality services and luxury management.",
    },
  ];

  return (
    <section className="w-full bg-white px-4 py-10 font-khmer">
      <div className="mx-auto max-w-7xl">
        {/* Title */}
        <h2 className="mb-10 text-center text-3xl font-bold leading-relaxed text-[#1f2f4f] md:text-4xl">
          តើអ្នកណាខ្លះអាចដាក់ពាក្យសុំការបណ្តុះបណ្តាលជំនាញ៖ លក្ខខណ្ឌដូចខាងក្រោម
        </h2>

        {/* Top Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {topCards.map((card, index) => (
            <div key={index} className="group h-75 perspective-1000px">
              <div className="relative h-full w-full rounded-xl transition-all duration-700 transform-3d group-hover:transform-[rotateY(180deg)]">
                {/* Front Card */}
                <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center rounded-xl border border-gray-300 bg-gray-50 px-6 py-5 text-center shadow-sm backface-hidden">
                  <img
                    src={card.icon}
                    alt={card.title}
                    className="mb-4 h-16 w-16 object-contain"
                  />

                  <h3 className="mb-4 text-xl font-bold leading-relaxed text-gray-700">
                    {card.title}
                  </h3>

                  <div
                    className={`space-y-2 text-base leading-8 ${
                      card.red ? "text-red-500" : "text-gray-600"
                    }`}
                  >
                    {card.desc.map((item, i) => (
                      <p key={i}>{item}</p>
                    ))}
                  </div>
                </div>

                {/* Back Card */}
                <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center rounded-xl border border-[#1f2f4f] bg-[#1f2f4f] px-6 py-5 text-center text-white shadow-xl backface-hidden transform-[rotateY(180deg)]">
                  <h3 className="mb-4 text-xl font-bold leading-relaxed">
                    {card.backTitle}
                  </h3>

                  <div className="space-y-3 text-base leading-8 text-white/90">
                    {card.backDesc.map((item, i) => (
                      <p key={i}>{item}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skill Icons */}
        <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-4">
          {skills.map((item, index) => (
            <div
              key={index}
              className="group  h-75 perspective-1000px flex flex-col items-center justify-center"
            >
              <div className="relative flex h-full w-full items-center justify-center transition-all duration-700 transform-3d group-hover:transform-[rotateY(180deg)]">
                {/* Front Card */}
                <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center rounded-xl bg-gray-50 shadow-sm backface-hidden">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="mb-4 h-16 w-16 object-contain"
                  />
                  <h4 className="text-lg font-semibold leading-8 text-[#1f2f4f]">
                    {item.title}
                  </h4>
                </div>

                {/* Back Card */}
                <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center rounded-xl bg-[#1f2f4f] text-white p-4 shadow-xl backface-hidden transform-[rotateY(180deg)]">
                  <p className="text-base text-white/90">{item.backDesc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
