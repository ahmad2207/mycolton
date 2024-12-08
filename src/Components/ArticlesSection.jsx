// import React from "react";
// import articleImage1 from "../assets/images/articleImage1.png" // Replace with actual image path
// import articleImage2 from "../assets/images/articleImage2.png"; // Replace with actual image path

// const ArticlesSection = () => {
//   const articles = [
//     {
//       title: "The Lost Era of Venture Capital and the Birth of the Venture Catalyst",
//       description:
//         "Exploring the transition from traditional venture capital to a more dynamic and collaborative approach in Africa.",
//       link: "https://medium.com/dream-of-a-new-nigeria/the-lost-era-of-venture-capital-and-the-birth-of-the-venture-catalyst-1b7ed8b7164b",
//       image: articleImage1,
//     },
//     {
//       title: "Peaks and Valleys: The Year in View for African Deals",
//       description:
//         "A detailed review of the highs and lows in African deal-making, with insights for the future.",
//       link: "https://mydeeds.medium.com/peaks-and-valleys-the-year-in-view-for-african-deals-c02e845cbc71",
//       image: articleImage2,
//     },
//     // Add more articles here as needed
//   ];

//   return (
//     <section id="articles" className="py-20 bg-gray-100">
//       <div className="text-center mb-12">
//         <h2 className="text-4xl font-bold text-gray-800">Latest Articles</h2>
//         <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
//           Stay informed with our latest insights and stories about venture capital, trade, and global markets.
//         </p>
//       </div>

//       <div className="flex overflow-x-auto space-x-6 px-4 m-4 ml-2 md:px-10 lg:justify-center">
//         {articles.map((article, index) => (
//           <div
//             key={index}
//             className="min-w-[300px] flex-shrink-0 bg-white rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
//           >
//             {/* Article Image */}
//             <img
//               src={article.image}
//               alt={article.title}
//               className="h-48 w-full object-cover rounded-t-lg"
//             />
//             {/* Article Details */}
//             <div className="p-6">
//               <h3 className="text-xl font-semibold text-gray-800">{article.title}</h3>
//               <p className="text-gray-600 mt-2">{article.description}</p>
//               <a
//                 href={article.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-block mt-4 text-blue-500 hover:underline font-semibold"
//               >
//                 Read More
//               </a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ArticlesSection;

import React from "react";
import articleImage1 from "../assets/images/articleImage1.png"; // Replace with actual image path
import articleImage2 from "../assets/images/articleImage2.png"; // Replace with actual image path

const ArticlesSection = () => {
  const articles = [
    {
      title: "The Lost Era of Venture Capital and the Birth of the Venture Catalyst",
      description:
        "Exploring the transition from traditional venture capital to a more dynamic and collaborative approach in Africa.",
      link: "https://medium.com/dream-of-a-new-nigeria/the-lost-era-of-venture-capital-and-the-birth-of-the-venture-catalyst-1b7ed8b7164b",
      image: articleImage1,
    },
    {
      title: "Peaks and Valleys: The Year in View for African Deals",
      description:
        "A detailed review of the highs and lows in African deal-making, with insights for the future.",
      link: "https://mydeeds.medium.com/peaks-and-valleys-the-year-in-view-for-african-deals-c02e845cbc71",
      image: articleImage2,
    },
    // Add more articles here as needed
  ];

  return (
    <section id="articles" className="py-20 bg-gray-100">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">Latest Articles</h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Stay informed with our latest insights and stories about venture capital, trade, and global markets.
        </p>
      </div>

      <div className="flex overflow-x-auto space-x-8 px-4 md:px-10 lg:justify-center">
        {articles.map((article, index) => (
          <div
            key={index}
            className="min-w-[250px] max-w-[500px] flex-shrink-0 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            {/* Article Image */}
            <img
              src={article.image}
              alt={article.title}
              className="h-36 w-full object-cover rounded-t-lg"
            />
            {/* Article Details */}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800">{article.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{article.description}</p>
              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-blue-500 hover:underline font-medium"
              >
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ArticlesSection;
