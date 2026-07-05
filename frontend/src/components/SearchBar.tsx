import { FiSearch } from "react-icons/fi";

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

const SearchBar = ({ value, onChange, placeholder }: SearchBarProps) => {
    return (
        <div className="search-bar">
            <FiSearch className="search-bar-icon" />
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder || "Search..."}
            />
        </div>
    );
};

export default SearchBar;
