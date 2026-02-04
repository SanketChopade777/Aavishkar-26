import React from "react";

const Rulebooks = () => {
  const rulebooks = [
    {
      name: "Complete Rulebook",
      size: "10.5 MB",
      type: "PDF",
      link: "https://drive.google.com/file/d/1S3S5YRK3NAlfAMb3TmapuC7lfv0yxPI-/view?usp=sharing",
    },
    {
      name: "Technical Events",
      size: "3.8 MB",
      type: "PDF",
      link: "https://drive.google.com/file/d/1bzYnxsy9OsPGAZLKknrMXpOCevDoIRm2/view?usp=sharing",
    },
    {
      name: "Non-Technical Events",
      size: "2.8 MB",
      type: "PDF",
      link: "https://drive.google.com/file/d/1n50kRL9udpaKJBoy54qe-M69Lv4KBAgX/view?usp=sharing",
    },
    {
      name: "Open Events",
      size: "2.2 MB",
      type: "PDF",
      link: "https://drive.google.com/file/d/1fC5TdjEPMxGj9LzT08Q3B5syTsEkMQj3/view?usp=sharing",
    },
  ];

  // Convert Google Drive view links to direct download links
  const getDownloadLink = (viewLink) => {
    if (viewLink.includes("/view?")) {
      const fileId = viewLink.split("/d/")[1]?.split("/")[0];
      return `https://drive.google.com/uc?export=download&id=${fileId}`;
    }
    return viewLink;
  };

  // Function to open in new tab (for view)
  const getViewLink = (viewLink) => {
    return viewLink;
  };

  return (
    <section id="rulebooks" className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="section-title">
          <span className="gradient-text">Rulebooks & Resources</span>
        </h2>

        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {rulebooks.map((book, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-blue-900/30 to-gray-900/50 p-6 rounded-xl border border-blue-800/50"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-bold">{book.name}</h4>
                    <p className="text-sm text-gray-400">
                      {book.type} • {book.size}
                    </p>
                  </div>
                  <a
                    href={getViewLink(book.link)}
                    // target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-800 p-3 rounded-lg hover:bg-blue-700 transition-colors"
                    title="View PDF"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </a>
                </div>
                <div className="flex gap-2">
                  <a
                    href={getDownloadLink(book.link)}
                    download
                    className="flex-1 bg-blue-800 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center"
                  >
                    <button className="w-full">Download</button>
                  </a>
                  <a
                    href={getViewLink(book.link)}
                    // target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 border border-blue-700 text-blue-300 py-2 rounded-lg hover:bg-blue-800/30 transition-colors text-center"
                  >
                    <button className="w-full">Preview</button>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 p-8 rounded-xl border border-blue-800/50">
            <h3 className="text-2xl font-bold mb-4">Important Links</h3>
            <div className="space-y-4">
              <a
                href="YOUR_REGISTRATION_FORM_LINK"
                // target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-blue-900/20 rounded-lg hover:bg-blue-800/30 transition-colors group"
              >
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></div>
                  <span>Registration Form (Live)</span>
                </div>
                <svg
                  className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
              <a
                href="https://maps.app.goo.gl/XBosBrstX2w9MfTv9"
                // target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-blue-900/20 rounded-lg hover:bg-blue-800/30 transition-colors group"
              >
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3"></div>
                  <span>Accommodation Details</span>
                </div>
                <svg
                  className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
              <a
                href="https://maps.app.goo.gl/XBosBrstX2w9MfTv9"
                // target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-blue-900/20 rounded-lg hover:bg-blue-800/30 transition-colors group"
              >
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                  <span>Venue Map & Directions</span>
                </div>
                <svg
                  className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            </div>

            <div className="mt-6 pt-6 border-t border-blue-800/30">
              <h4 className="text-lg font-bold mb-3">Quick Guide</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start">
                  <svg
                    className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Click "Download" for direct file download</span>
                </div>
                <div className="flex items-start">
                  <svg
                    className="w-5 h-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  <span>Click "Preview" to view in browser</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Rulebooks;
