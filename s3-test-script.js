import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { createReadStream } from "fs";
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// --- Configuration ---
const bucketName = 'evershop-image-bucket';
const region = 'ap-south-1';
const accessKeyId = 'AKIA5FTZFIW3YG4ZGOFY';
const secretAccessKey = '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';
const filePath = './s3-test.txt'; // The file we just created
const objectKey = 'test-upload.txt'; // The name of the file in S3
// --------------------

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const s3Client = new S3Client({
  region: region,
  credentials: {
    accessKeyId: accessKeyId,
    secretAccessKey: secretAccessKey,
  },
});

const run = async () => {
  try {
    const fileStream = createReadStream(join(__dirname, filePath));
    const uploadParams = {
      Bucket: bucketName,
      Key: objectKey,
      Body: fileStream,
    };
    
    console.log(`Attempting to upload ${filePath} to s3://${bucketName}/${objectKey}...`);
    const data = await s3Client.send(new PutObjectCommand(uploadParams));
    console.log("✅ Success! File uploaded.", data);
  } catch (err) {
    console.log("❌ Error! Upload failed.", err);
  }
};

run();
