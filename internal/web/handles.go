package web

import (
	"html/template"
	"log"
	"net/http"
)

func serveHome(w http.ResponseWriter, _ *http.Request) {
	ts, err := template.ParseFiles("./ui/pages/home.html")
	if err != nil {
		log.Print(err.Error())
		http.Error(w, "Internal Server Error", 500)
		return
	}

	err = ts.Execute(w, nil)
	if err != nil {
		log.Print(err.Error())
		http.Error(w, "Internal Server Error", 500)
	}
}
