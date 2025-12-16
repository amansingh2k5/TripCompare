import { useState } from "react";
import SearchForm from "./components/SearchForm";
import Results from "./components/Results";

function App() {
  const [searchData, setSearchData] = useState(null);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">TripCompare</h1>

      <SearchForm onSearch={setSearchData} />

      {searchData && <Results data={searchData} />}
    </div>
  );
}

export default App;
