'use client'

import { TextField, Select, MenuItem, FormControl, InputLabel } from '@mui/material'
import DateReserve from '@/components/DateReserve'

export default function BookingPage() {
  return (
    <main className="p-6 max-w-2xl mx-auto mt-10">
      <h1 className="text-3xl font-bold">Venue Booking</h1>
      <form className="flex flex-col gap-4 mt-4 w-fit">
        <TextField
          name="Name-Lastname"
          label="Name-Lastname"
          variant="standard"
          className="w-80"
        />
        <TextField
          name="Contact-Number"
          label="Contact-Number"
          variant="standard"
          className="w-80"
        />
        <FormControl variant="standard" className="w-80">
          <InputLabel id="venue-label">Venue</InputLabel>
          <Select id="venue" labelId="venue-label">
            <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>
            <MenuItem value="Spark">Spark Space</MenuItem>
            <MenuItem value="GrandTable">The Grand Table</MenuItem>
          </Select>
        </FormControl>
        <DateReserve />
        <button
          name="Book Venue"
          className="w-80 py-2 bg-black text-white font-semibold rounded hover:bg-gray-800 transition-colors"
        >
          Book Venue
        </button>
      </form>
    </main>
  )
}
