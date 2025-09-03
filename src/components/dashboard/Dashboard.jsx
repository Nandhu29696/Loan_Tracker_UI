// src/pages/Dashboard.js
import React, { useState, useEffect } from 'react';
import PdfViewer from '../pdfhandler/PdfViewer';
 
function Dashboard() {
  const samplePDF = process.env.PUBLIC_URL + '/sample.pdf';

  const [extractedData, setExtractedData] = useState({
    "Borrower": "Francis W. Frandsen",
    "Co-Borrower": "Ddrothy Marie Staniszewski\nme",
    "Estimate of Appraised Value": "1",
    "FHA Case No. (HECM)": "199-0026593",
    "Lender Case No.": "2200034370",
    "Loan Origination Fee": null,
    "Loan Payment Plans": {
      "Line of Credit": true,
      "Modified Tenure": true,
      "Modified Term": true,
      "Single Lump Sum Disbursement": false,
      "Tenure": false,
      "Term": false,
      "Undecided": true
    },
    "Property Address": "",
    "Property Title": "Francis W",
    "Purpose of Loan": [
      "Additional Income",
      "Home Improvements",
      "Payment of Taxes",
      "Payment of Insurance",
      "Leisure",
      "Medical"
    ],
    "Trust Type": {
      "Inter Vivos (Living) Trust": true,
      "Irrevocable Trust": true,
      "Revocable Trust": true
    },
    "Year Built": null
  });

  const fieldCategories = {
    "Borrower": "Borrower Info",
    "Co-Borrower": "Borrower Info",
    "Estimate of Appraised Value": "Property",
    "FHA Case No. (HECM)": "Loan",
    "Lender Case No.": "Loan",
    "Loan Origination Fee": "Loan",
    "Loan Payment Plans": "Loan",
    "Property Address": "Property",
    "Property Title": "Property",
    "Purpose of Loan": "Loan",
    "Trust Type": "Trust",
    "Year Built": "Property",
  };

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaved, setIsSaved] = useState(true);

  // Count per category
  const categoryCounts = Object.entries(fieldCategories).reduce((counts, [key, category]) => {
    counts[category] = (counts[category] || 0) + 1;
    return counts;
  }, {});

  const categories = ['All', ...Object.keys(categoryCounts)];

  // Filter logic
  const filteredKeys = Object.keys(extractedData).filter((key) => {
    const categoryMatch = selectedCategory === 'All' || fieldCategories[key] === selectedCategory;
    if (!categoryMatch) return false;

    const value = extractedData[key];

    // Flatten nested values for search matching
    let valueString = '';
    if (typeof value === 'string' || typeof value === 'number' || value === null) {
      valueString = String(value ?? '');
    } else if (Array.isArray(value)) {
      valueString = value.join(' ').toLowerCase();
    } else if (typeof value === 'object') {
      valueString = Object.entries(value).map(([k, v]) => `${k} ${v}`).join(' ').toLowerCase();
    }

    return (
      key.toLowerCase().includes(searchQuery.toLowerCase()) ||
      valueString.includes(searchQuery.toLowerCase())
    );
  });

  const handleSave = () => {
    localStorage.setItem('extractedData', JSON.stringify(extractedData));
    setIsSaved(true);
    alert('Data saved!');
  };

  useEffect(() => {
    setIsSaved(false);
  }, [extractedData]);

  return (
  <div className="flex gap-8 p-6 bg-gray-50 font-sans">
    {/* Left: PDF Viewer */}
    <PdfViewer fileUrl={samplePDF} />

    {/* Right: Extracted Data */}
    <div className="w-[400px] max-w-full bg-gray-50 p-5 overflow-y-auto max-h-[90vh] rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">Extracted Insights</h2>

      {/* Filter Controls */}
      <div className="flex items-center gap-3 mb-3">
        <label className="text-sm font-medium text-gray-700">Category:</label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-[200px] px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat === 'All' ? 'All' : `${cat} (${categoryCounts[cat]})`}
            </option>
          ))}
        </select>

        <button
          onClick={() => {
            setSelectedCategory('All');
            setSearchQuery('');
          }}
          className="ml-2 bg-red-500 hover:bg-red-700 text-white text-lg px-3 py-1 rounded-lg cursor-pointer"
          title="Clear Filter"
        >
          ❌
        </button>
      </div>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search any field..."
        className="w-full px-3 py-2 mb-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* Data List */}
      <div className="flex flex-col gap-4">
        {filteredKeys.map((key) => {
          const value = extractedData[key];

          return (
            <div
              className="p-3 border border-gray-300 rounded-xl shadow-sm bg-white"
              key={key}
            >
              <label className="font-semibold block mb-1 text-gray-600">{key}</label>

              {/* Render based on type */}
              {typeof value === 'string' || typeof value === 'number' || value === null ? (
                <input
                  type="text"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={value === null ? '' : value}
                  onChange={(e) => {
                    setExtractedData({
                      ...extractedData,
                      [key]: e.target.value,
                    });
                  }}
                />
              ) : Array.isArray(value) ? (
                value.map((item, idx) => (
                  <input
                    key={idx}
                    type="text"
                    className="w-full px-3 py-2 mb-1 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={item}
                    onChange={(e) => {
                      const updatedArray = [...value];
                      updatedArray[idx] = e.target.value;
                      setExtractedData({
                        ...extractedData,
                        [key]: updatedArray,
                      });
                    }}
                  />
                ))
              ) : typeof value === 'object' ? (
                Object.entries(value).map(([subKey, subValue]) => (
                  <div key={subKey} className="ml-3 mb-1">
                    <label className="text-sm text-gray-600">{subKey}: </label>
                    {typeof subValue === 'boolean' ? (
                      <input
                        type="checkbox"
                        checked={subValue}
                        onChange={(e) => {
                          setExtractedData({
                            ...extractedData,
                            [key]: {
                              ...value,
                              [subKey]: e.target.checked,
                            },
                          });
                        }}
                      />
                    ) : (
                      <input
                        type="text"
                        className="ml-2 px-2 py-1 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-green-400"
                        value={subValue}
                        onChange={(e) => {
                          setExtractedData({
                            ...extractedData,
                            [key]: {
                              ...value,
                              [subKey]: e.target.value,
                            },
                          });
                        }}
                      />
                    )}
                  </div>
                ))
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        disabled={isSaved}
        className={`mt-5 px-5 py-2 rounded-lg font-bold text-white ${
          isSaved
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-green-600 hover:bg-green-700'
        }`}
      >
        💾 {isSaved ? 'Saved' : 'Save All'}
      </button>
    </div>
  </div>
);

}

export default Dashboard;
