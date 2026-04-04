import { useMemo, useState } from "react";
import { useTours } from "../context/TourContext";
import locationData from "../data/locationData.json";

const parsePrice = (priceStr) => {
  const numbers = priceStr?.match(/\d[\d,]*/g) || [];
  const lastValue = numbers[numbers.length - 1];
  return lastValue ? parseInt(lastValue.replace(/,/g, ""), 10) : 0;
};

export const useTourFilters = ({ selectedVibeExternal } = {}) => {
  const { tours } = useTours();
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedStates, setSelectedStates] = useState([]);
  const [selectedCities, setSelectedCities] = useState([]);
  const [selectedDays, setSelectedDays] = useState("All Durations");
  const [selectedVibeState, setSelectedVibe] = useState("All Vibes");
  const [priceRange, setPriceRange] = useState(150000);
  const selectedVibe = selectedVibeExternal ?? selectedVibeState;

  const allStatesFlattened = useMemo(() => Object.values(locationData).flat(), []);

  const displayStates = useMemo(
    () => (selectedRegion ? locationData[selectedRegion] || [] : allStatesFlattened),
    [selectedRegion, allStatesFlattened]
  );

  const displayCities = useMemo(() => {
    if (selectedStates.length > 0) {
      return allStatesFlattened
        .filter((state) => selectedStates.includes(state.state))
        .flatMap((state) => state.cities);
    }

    if (selectedRegion) {
      return (locationData[selectedRegion] || []).flatMap((state) => state.cities);
    }

    return allStatesFlattened.flatMap((state) => state.cities);
  }, [selectedStates, selectedRegion, allStatesFlattened]);

  const resetFilters = () => {
    setSelectedRegion("");
    setSelectedStates([]);
    setSelectedCities([]);
    setSelectedDays("All Durations");
    setSelectedVibe("All Vibes");
    setPriceRange(150000);
  };

  const filteredTours = useMemo(
    () =>
      tours.filter((tour) => {
        const matchVibe =
          selectedVibe === "All Vibes" || tour.mood?.toLowerCase() === selectedVibe.toLowerCase();
        const matchRegion = !selectedRegion || tour.region === selectedRegion;
        const matchState = selectedStates.length === 0 || selectedStates.includes(tour.state);
        const matchCity = selectedCities.length === 0 || selectedCities.includes(tour.city);
        const tourDays = tour.days?.toLowerCase() || "";
        const matchDays =
          selectedDays === "All Durations" ||
          (selectedDays === "Same Day" && tourDays.includes("same")) ||
          (selectedDays === "2-3 Days" && (tourDays.includes("2") || tourDays.includes("3"))) ||
          (selectedDays === "4+ Days" && parseInt(tourDays, 10) >= 4);

        return (
          matchVibe &&
          matchRegion &&
          matchState &&
          matchCity &&
          matchDays &&
          parsePrice(tour.priceRange) <= priceRange
        );
      }),
    [priceRange, selectedCities, selectedDays, selectedRegion, selectedStates, selectedVibe, tours]
  );

  return {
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
    filteredTours,
    displayStates,
    displayCities,
    resetFilters,
  };
};
