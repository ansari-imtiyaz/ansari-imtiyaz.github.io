# Imtiyaz Ansari – Portfolio

Upload everything in this folder to the root of your `ansari-imtiyaz.github.io` repository.

```
index.html              shell: sidebar + shared look
sections/
  about.html            About me      (html + css + code in one file)
  biodata.html          BioData
  education.html        Education
  skills.html           Skills        (edit the SKILLS list)
  projects.html         Projects      (edit the PROJECTS list)
  experience.html       Experience    (edit the EXPERIENCE list)
  certificates.html     Certificates  (edit the CERTS list)
images/
  photo.jpg             your photo (About me)
  projects/             project images, named as in projects.html
```

Preview on your computer (sections load with fetch, so double-clicking index.html will not work):

    cd portfolio-folder
    python3 -m http.server 8000      # then open http://localhost:8000

On GitHub Pages it just works. If the browser shows an old version, change `VERSION` in index.html.
