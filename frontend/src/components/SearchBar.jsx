import Icon from "./Icon";

export default function SearchBar({
  search,
  setSearch,
  placeholder = "Search crops…",
}) {
  return (
    <div className="search-wrap">
      <Icon name="search" size={19} />

      <input
        type="search"
        aria-label="Search current page"
        placeholder={placeholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      {search && (
        <button
          className="icon-button search-clear"
          onClick={() => setSearch("")}
          aria-label="Clear search"
        >
          <Icon name="close" size={17} />
        </button>
      )}
    </div>
  );
}
