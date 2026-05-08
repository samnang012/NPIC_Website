export default function StudyTimeSection() {
  const schedules = [
    {
      title: "ថ្នាក់បរិញ្ញាបត្រ និងបរិញ្ញាបត្រជាន់ខ្ពស់",
      time: "ថ្ងៃច័ន្ទ-សុក្រ ៖ ៨:០០-១២:០០ និង ១៣:០០-១៦:០០",
    },
    {
      title: "បរិ.វិទ្យាល័យបច្ចេកទេស & បរិ.រងបច្ចេកទេស",
      time: "ថ្ងៃច័ន្ទ-សុក្រ ៖ ៨:០០-១២:០០",
    },
    {
      title: "បណ្ដុះបណ្ដាលខ្លីបច្ចេកទេស",
      time: "ថ្ងៃច័ន្ទ-សុក្រ ៖ ៨:០០-១២:០០ និង១៣:០០-១៧:០០",
    },
    {
      title: "ថ្នាក់បរិញ្ញាបត្រ និងបរិញ្ញាបត្រជាន់ខ្ពស់\n(ចុងសប្តាហ៍)",
      time: "ថ្ងៃសៅរ៍ ៖ ៥:៣០ ល្ងាច - ៨:៣០ យប់",
    },
    {
      title: "ថ្នាក់សញ្ញាបត្របច្ចេកទេស បរិញ្ញាបត្រ\n(វគ្គសិក្សា)",
      time: "ថ្ងៃសៅរ៍ ៖ ៨:០០-១២:០០ និង ១៣:០០-១៧:០០",
    },
  ];

  return (
    <section className="w-full bg-[#f8f9fb] py-10">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-[220px_1fr] lg:px-10">
        {/* Left Title */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#f9ad2f] text-[#f9ad2f]">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v6l4 2" />
            </svg>
          </div>

          <h2 className="text-3xl font-bold text-[#20365c]">ម៉ោងសិក្សា</h2>
        </div>

        {/* Schedule Content */}
        <div className="grid grid-cols-1 gap-x-20 gap-y-8 md:grid-cols-2">
          {schedules.map((item, index) => (
            <div key={index}>
              <h3 className="whitespace-pre-line text-[18px] font-bold leading-8 text-[#20365c]">
                {item.title}
              </h3>

              <p className="mt-2 text-[15px] font-semibold leading-7 text-[#9aa3b2]">
                {item.time}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
