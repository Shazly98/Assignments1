# Assignment 4 - Part 1: ERD

Open `erd.html` in the browser to see the diagram. You can take a screenshot and submit it.

## Entities

**Musician**
- musician_id (PK)
- name
- street
- city
- phone

**Instrument**
- name (PK)
- musical_key

**Album**
- album_id (PK)
- title
- copyright_date

**Song**
- title (PK)
- author

## Relationships

1. **plays** (Musician M : N Instrument)
   - a musician may play several instruments
   - an instrument may be played by several musicians

2. **contains** (Album 1 : N Song)
   - an album has many songs
   - a song appears on only one album

3. **performs** (Musician M : N Song)
   - a song is performed by one or more musicians
   - a musician may perform many songs

4. **produces** (Musician 1 : N Album)
   - each album has exactly one producer
   - a producer may produce several albums

# Part 2: Schema mapping

See `mapping.sql`.

- Musician, Instrument, Album, Song become tables
- M:N relationships (plays, performs) become new tables: Plays, Performs
- 1:N relationships: put the FK on the many side
  - Album.producer_id
  - Song.album_id
