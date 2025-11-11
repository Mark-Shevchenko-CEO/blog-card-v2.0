import { Calendar, Clock, ArrowRight } from "lucide-react";

export default function App() {
  const categories = {
    tech: {
      name: "Технології",
      color: "bg-indigo-100 text-indigo-700 ring-indigo-200",
    },
    psychology: {
      name: "Психологія",
      color: "bg-pink-100 text-pink-700 ring-pink-200",
    },
  };

  const story = {
    title: "Як Марко створив свій перший pet-проєкт",
    excerpt:
      "Марко — студент інженерії програмного забезпечення. Він вирішив створити власний блог-проєкт у React, використовуючи TailwindCSS і Vite.",
    date: "12 листопада 2025",
    reading: "6 хв читання",
    category: "tech",
    cover: "https://picsum.photos/seed/marko-dev/800/600",
    author: {
      name: "Марко Р.",
      role: "Студент інженерії ПЗ",
      avatar: "https://i.pravatar.cc/100?img=12",
    },
  };

  function CategoryPill({ kind }) {
    const c = categories[kind] ?? categories.tech;
    return (
      <span
        className={`inline-block px-3 py-1 text-xs font-medium rounded-full ring-1 ${c.color}`}
      >
        {c.name}
      </span>
    );
  }

  function MetaRow({ date, reading }) {
    return (
      <div className="flex items-center gap-4 text-gray-600 text-sm mt-3">
        <span className="flex items-center gap-1">
          <Calendar size={16} />
          {date}
        </span>
        <span className="flex items-center gap-1">
          <Clock size={16} />
          {reading}
        </span>
      </div>
    );
  }

  function BlogCard() {
    return (
      <article className="max-w-3xl mx-auto bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 mt-10">
        <div className="grid grid-cols-2 gap-0">
          
          {/* Left side — image */}
          <div className="h-full">
            <img
              src={story.cover}
              className="w-full h-full object-cover"
              alt="cover"
            />
          </div>

          {/* Right side — content */}
          <div className="p-6 flex flex-col justify-between">
            <div>
              <CategoryPill kind={story.category} />
              <h2 className="text-2xl font-semibold mt-3">{story.title}</h2>
              <p className="text-gray-700 mt-2">{story.excerpt}</p>

              <MetaRow date={story.date} reading={story.reading} />
            </div>

            <div className="flex items-center gap-3 mt-6">
              <img
                src={story.author.avatar}
                alt=""
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium">{story.author.name}</p>
                <p className="text-sm text-gray-600">{story.author.role}</p>
              </div>
            </div>

            <a
              href="#"
              className="mt-4 inline-flex items-center text-indigo-600 font-medium hover:underline"
            >
              Читати далі <ArrowRight size={18} className="ml-1" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <BlogCard />
    </div>
  );
}
