import { createContext, useContext } from 'react'

export const Language = createContext('en')
const malayalam: Record<string, string> = {
  "Travancore Devaswom Board": "തിരുവിതാംകൂർ ദേവസ്വം ബോർഡ്",
  "Guest house booking": "അതിഥി മന്ദിരം ബുക്കിംഗ്",
  "Guest house": "അതിഥി മന്ദിരം",
  "Night": "താമസ തീയതി",
  "Room type": "മുറിയുടെ തരം",
  "Check-in": "പ്രവേശനം",
  "Check-in passed": "പ്രവേശന സമയം കഴിഞ്ഞു",
  "Fully booked": "ഒഴിവില്ല",
  "available": "ലഭ്യമാണ്",
  "Book": "ബുക്ക് ചെയ്യുക",
  "Booking…": "ബുക്ക് ചെയ്യുന്നു…",
  "Booking confirmed": "ബുക്കിംഗ് സ്ഥിരീകരിച്ചു",
  "Booking failed. Please retry.": "ബുക്കിംഗ് പരാജയപ്പെട്ടു. വീണ്ടും ശ്രമിക്കുക.",
  "Name": "പേര്",
  "Phone (10 digits)": "ഫോൺ നമ്പർ (10 അക്കങ്ങൾ)",
  "Rooms": "മുറികളുടെ എണ്ണം",
  "Loading…": "ലോഡ് ചെയ്യുന്നു…",
  "No results": "ഫലങ്ങളില്ല",
  "Retry": "വീണ്ടും ശ്രമിക്കുക",
  "Could not load.": "ലോഡ് ചെയ്യാനായില്ല.",
  "Could not load. Please retry.": "ലോഡ് ചെയ്യാനായില്ല. വീണ്ടും ശ്രമിക്കുക.",
  "My bookings": "എന്റെ ബുക്കിംഗുകൾ",
  "Back to rooms": "മുറികളിലേക്ക് മടങ്ങുക",
  "Find bookings": "ബുക്കിംഗുകൾ തിരയുക",
  "Cancel booking": "ബുക്കിംഗ് റദ്ദാക്കുക",
  "Cancel this booking?": "ഈ ബുക്കിംഗ് റദ്ദാക്കണോ?",
  "Cancelled": "റദ്ദാക്കി",
  "Confirmed": "സ്ഥിരീകരിച്ചു",
  "Updating…": "പുതുക്കുന്നു…",
  "Cancellation failed. Your booking is still confirmed.": "റദ്ദാക്കാനായില്ല. ബുക്കിംഗ് ഇപ്പോഴും നിലവിലുണ്ട്.",
  "Standard": "സ്റ്റാൻഡേർഡ്",
  "Deluxe": "ഡീലക്സ്",
  "Family": "ഫാമിലി",
  "Pamba": "പമ്പ",
  "Sannidhanam": "സന്നിധാനം",
  "Nilakkal": "നിലയ്ക്കൽ"
}

export function useLanguage() {
  const language = useContext(Language)
  const t = (text: string) => language === 'ml' ? malayalam[text] ?? text : text
  const format = (date: string) => new Date(date).toLocaleString(language + '-IN', {
    timeZone: 'Asia/Kolkata', dateStyle: 'medium',
    timeStyle: date.includes('T') ? 'short' : undefined,
  })
  return { t, format }
}
