import * as FileSystem from 'expo-file-system';
import * as XLSX from 'xlsx';
import { Lead } from '../types';

interface ParsedLead {
  name: string;
  phoneNumber: string;
  notes?: string;
}

export const parseExcelFile = async (uri: string): Promise<ParsedLead[]> => {
  try {
    const fileContent = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    const workbook = XLSX.read(fileContent, { type: 'base64' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(worksheet) as Record<string, any>[];

    const leads: ParsedLead[] = [];

    for (const row of jsonData) {
      const name = String(row.name || row.Name || row.NAME || row['Full Name'] || row['Full name'] || '').trim();
      const phoneNumber = String(row.phone || row.Phone || row.PHONE || row['Phone Number'] || row['phone number'] || row.number || row.Number || '').trim();
      const notes = row.notes || row.Notes || row.NOTES || row.note || row.Note || '';

      if (name && phoneNumber) {
        leads.push({
          name,
          phoneNumber: phoneNumber.replace(/\D/g, ''), // Remove non-digits
          notes: notes ? String(notes).trim() : undefined,
        });
      }
    }

    return leads;
  } catch (error) {
    console.error('Error parsing Excel file:', error);
    throw new Error('Failed to parse Excel file');
  }
};

export const parseCSVFile = async (uri: string): Promise<ParsedLead[]> => {
  try {
    const fileContent = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    const lines = fileContent.split('\n').filter(line => line.trim());
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());

    const nameIndex = headers.findIndex(h => h.includes('name'));
    const phoneIndex = headers.findIndex(h => h.includes('phone') || h.includes('number'));
    const notesIndex = headers.findIndex(h => h.includes('note'));

    const leads: ParsedLead[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      const name = nameIndex >= 0 ? values[nameIndex] : '';
      const phoneNumber = phoneIndex >= 0 ? values[phoneIndex] : '';
      const notes = notesIndex >= 0 ? values[notesIndex] : undefined;

      if (name && phoneNumber) {
        leads.push({
          name,
          phoneNumber: phoneNumber.replace(/\D/g, ''),
          notes: notes ? notes.trim() : undefined,
        });
      }
    }

    return leads;
  } catch (error) {
    console.error('Error parsing CSV file:', error);
    throw new Error('Failed to parse CSV file');
  }
};

export const parseFile = async (uri: string, mimeType?: string): Promise<ParsedLead[]> => {
  if (mimeType?.includes('csv') || uri.endsWith('.csv')) {
    return parseCSVFile(uri);
  } else {
    return parseExcelFile(uri);
  }
};

