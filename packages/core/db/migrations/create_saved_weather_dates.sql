-- Create saved_weather_dates table
CREATE TABLE IF NOT EXISTS saved_weather_dates (
  id SERIAL PRIMARY KEY,
  user_id TEXT NOT NULL,
  date TEXT NOT NULL,
  location TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_saved_weather_dates_user_id ON saved_weather_dates(user_id);
CREATE INDEX IF NOT EXISTS idx_saved_weather_dates_date ON saved_weather_dates(date);

