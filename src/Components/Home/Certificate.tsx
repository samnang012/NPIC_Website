export default function AchievementSection() {
  const items = [
    {
      icon: "/images/icon1.png",
      title: "មុខជំនាញ 1",
      description: "មុខជំនាញការជាប់ 100% (ប្រសើរទៅមុខ)",
      percentage: "100%",
    },
    {
      icon: "/img/envelope.png",
      title: "មុខជំនាញ 2",
      description: "មុខជំនាញការជាប់ 90% (មិនទាន់បញ្ចប់)",
      percentage: "90%",
    },
    {
      icon: "/images/icon3.png",
      title: "មុខជំនាញ 3",
      description: "មុខជំនាញការជាប់ 80% (ត្រូវការកែលម្អ)",
      percentage: "80%",
    },
    {
      icon: "/images/icon4.png",
      title: "មុខជំនាញ 4",
      description: "មុខជំនាញការជាប់ 100% (ត្រូវការកែលម្អ)",
      percentage: "100%",
    },
  ];

  return (
    <section className="w-full bg-white py-10">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-[220px_1fr] lg:px-10">
        {/* Left Image */}
        <div className="flex justify-center items-center">
          <img
            src="/img/cert.jpg"
            alt="Image Example"
            className="rounded-lg shadow-lg w-full max-w-87.5"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="mb-6 text-3xl font-bold text-[#20365c]">
            អាហាររូបករណ៍សម្រាប់និស្សិត
          </h2>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-2">
            {items.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 rounded-lg bg-[#f8f9fb] p-6 shadow-md"
              >
                <img
                  src={item.icon}
                  alt={item.title}
                  className="h-12 w-12 rounded-full bg-[#f9ad2f] p-2 text-white"
                />
                <div>
                  <h3 className="text-xl font-semibold text-[#20365c]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9aa3b2]">{item.description}</p>
                  <p className="mt-2 text-base font-bold text-[#f9ad2f]">
                    {item.percentage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
