package web

import (
	"html/template"
	"log"
	"net/http"
)

func serveHome(w http.ResponseWriter, _ *http.Request) {
	files := []string{
		"./ui/pages/index.gohtml",
		"./ui/partials/login.gohtml",
	}

	ts, err := template.ParseFiles(files...)
	if err != nil {
		log.Print(err.Error())
		http.Error(w, "Internal Server Error", 500)
		return
	}

	err = ts.ExecuteTemplate(w, "index", nil)
	if err != nil {
		log.Print(err.Error())
		http.Error(w, "Internal Server Error", 500)
	}
}
