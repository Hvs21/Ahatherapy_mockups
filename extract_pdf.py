
import sys
try:
    from pypdf import PdfReader
except ImportError:
    try:
        from PyPDF2 import PdfReader
    except ImportError:
        print("No PDF library found")
        sys.exit(1)

reader = PdfReader("/Users/hvs/Downloads/0632835_Uniform-Policy-on-Mental-Health-and-Well-B_260114_211016.pdf")
text = ""
for page in reader.pages:
    text += page.extract_text() + "\n"

print(text)
