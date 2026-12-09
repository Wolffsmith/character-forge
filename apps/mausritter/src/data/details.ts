export type Birthsign = { name: string; disposition: string }

// Indexed by the d6 face minus one.
export const BIRTHSIGNS: Birthsign[] = [
  { name: 'Star', disposition: 'Brave / Reckless' },
  { name: 'Wheel', disposition: 'Industrious / Unimaginative' },
  { name: 'Acorn', disposition: 'Inquisitive / Stubborn' },
  { name: 'Storm', disposition: 'Generous / Wrathful' },
  { name: 'Moon', disposition: 'Wise / Mysterious' },
  { name: 'Mother', disposition: 'Nurturing / Worrying' },
]

export const COAT_COLOURS = ['Chocolate', 'Black', 'White', 'Tan', 'Grey', 'Blue']

export const COAT_PATTERNS = ['Solid', 'Brindle', 'Patchy', 'Banded', 'Marbled', 'Flecked']

export const PHYSICAL_DETAILS: Record<number, string> = {
  11: 'Scarred body',
  12: 'Corpulent body',
  13: 'Skeletal body',
  14: 'Willowy body',
  15: 'Tiny body',
  16: 'Massive body',
  21: 'War paint',
  22: 'Foreign clothes',
  23: 'Elegant clothes',
  24: 'Patched clothes',
  25: 'Fashionable clothes',
  26: 'Unwashed clothes',
  31: 'Missing ear',
  32: 'Lumpy face',
  33: 'Beautiful face',
  34: 'Round face',
  35: 'Delicate face',
  36: 'Elongated face',
  41: 'Groomed fur',
  42: 'Dreadlocks',
  43: 'Dyed fur',
  44: 'Shaved fur',
  45: 'Frizzy fur',
  46: 'Silky fur',
  51: 'Night black eyes',
  52: 'Eye patch',
  53: 'Blood red eyes',
  54: 'Wise eyes',
  55: 'Sharp eyes',
  56: 'Luminous eyes',
  61: 'Cropped tail',
  62: 'Whip-like tail',
  63: 'Tufted tail',
  64: 'Stubby tail',
  65: 'Prehensile tail',
  66: 'Curly tail',
}
