import { MongoClient } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const language = searchParams.get('language');

  if (!language) {
    return NextResponse.json({ error: 'Language parameter is required' }, { status: 400 });
  }

  // Check if MongoDB URI is set
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is not set');
    return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
  }

  let client;
  try {
    client = new MongoClient(process.env.MONGODB_URI);
    await client.connect();
    console.log('Connected to MongoDB');

    const db = client.db('elevenlabs'); // specify your database name
    const collection = db.collection('audios');

    const audioDoc = await collection.findOne({ language: language.toLowerCase() });
    console.log('Found document:', audioDoc);

    if (!audioDoc) {
      return NextResponse.json({ error: 'Audio not found for the specified language' }, { status: 404 });
    }

    return NextResponse.json({ url: audioDoc.audioUrl });
  } catch (error) {
    console.error('Error in API route:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  } finally {
    if (client) {
      await client.close();
    }
  }
}