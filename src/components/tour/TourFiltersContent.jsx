import { FaChevronDown, FaClock, FaMapMarkerAlt, FaMountain } from "react-icons/fa";
import TourDropdownField from "./TourDropdownField";
import { tourRegions } from "../../data/tourRegions";

const TourFiltersContent = ({
  selectedRegion,
  setSelectedRegion,
  selectedStates,
  setSelectedStates,
  selectedCities,
  setSelectedCities,
  selectedDays,
  setSelectedDays,
  selectedVibe,
  setSelectedVibe,
  priceRange,
  setPriceRange,
  displayStates,
  displayCities,
  openDropdown,
  setOpenDropdown,
}) => (
  <>
    <div className="space-y-3">
      <label className="block text-[10px] font-black uppercase italic tracking-widest text-slate-400">
        01. Region
      </label>
      <div className="grid grid-cols-2 gap-2">
        {tourRegions.map((region) => (
          <button
            key={region}
            onClick={() => {
              setSelectedRegion(selectedRegion === region ? "" : region);
              setSelectedStates([]);
              setSelectedCities([]);
              setOpenDropdown(null);
            }}
            className={`rounded-2xl border py-3 text-[11px] font-bold transition-all ${
              selectedRegion === region
                ? "bg-slate-900 text-white shadow-lg"
                : "border-transparent bg-slate-50 text-slate-400"
            }`}
          >
            {region}
          </button>
        ))}
      </div>
    </div>

    <TourDropdownField
      label="02. State"
      id="state"
      icon={<FaChevronDown />}
      value={selectedStates}
      options={displayStates.map((state) => state.state)}
      onSelect={(state) =>
        setSelectedStates((prev) =>
          prev.includes(state) ? prev.filter((item) => item !== state) : [...prev, state]
        )
      }
      multi={true}
      openDropdown={openDropdown}
      setOpenDropdown={setOpenDropdown}
    />

    <TourDropdownField
      label="03. City"
      id="city"
      icon={<FaMapMarkerAlt />}
      value={selectedCities}
      options={displayCities}
      onSelect={(city) =>
        setSelectedCities((prev) =>
          prev.includes(city) ? prev.filter((item) => item !== city) : [...prev, city]
        )
      }
      multi={true}
      openDropdown={openDropdown}
      setOpenDropdown={setOpenDropdown}
    />

    <TourDropdownField
      label="04. Duration"
      id="days"
      icon={<FaClock />}
      value={selectedDays}
      options={["All Durations", "Same Day", "2-3 Days", "4+ Days"]}
      onSelect={(days) => setSelectedDays(days)}
      openDropdown={openDropdown}
      setOpenDropdown={setOpenDropdown}
    />

    <TourDropdownField
      label="05. Experience"
      id="mood"
      icon={<FaMountain />}
      value={selectedVibe}
      options={["All Vibes", "Mountain", "Beach", "Adventure", "Heritage", "Spiritual", "Romantic"]}
      onSelect={(mood) => setSelectedVibe(mood)}
      openDropdown={openDropdown}
      setOpenDropdown={setOpenDropdown}
    />

    <div className="space-y-4 pt-2">
      <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-slate-800">
        <span>Max Budget</span>
        <span className="font-bold text-orange-600">₹{priceRange.toLocaleString()}</span>
      </div>
      <input
        type="range"
        min="5000"
        max="200000"
        step="5000"
        value={priceRange}
        onChange={(event) => setPriceRange(parseInt(event.target.value, 10))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-100 accent-orange-600"
      />
    </div>
  </>
);

export default TourFiltersContent;
