# college-department-website

Website for the Department of Computer Science and Engineering, KIET, Deemed to be University.

## Customize
- `index.html`: department text, courses table, labs and contact details.
- `script.js`: edit the `faculty` and `notices` arrays at the top.
- `style.css`: colors are in the `:root` block.
- `images/kiet-campus.png`: hero photo.

## Deploy on Amazon S3
1. S3 > Create bucket (unique name). Untick "Block all public access" and acknowledge.
2. Upload `index.html`, `style.css`, `script.js` and the `images` folder.
3. Properties > Static website hosting > Enable, index document: `index.html`.
4. Permissions > Bucket policy (replace BUCKET_NAME):
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicRead",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::BUCKET_NAME/*"
  }]
}
```
5. Open the bucket website endpoint under Static website hosting.

Optional: add CloudFront for HTTPS and a custom domain.
