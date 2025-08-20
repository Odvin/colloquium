package main

import (
	"flag"
	"log"
	"net/http"

	"github.com/Odvin/colloquium/internal/web"
)

var addr = flag.String("addr", ":8080", "http service address")

func main() {
	flag.Parse()

	mux := web.Routes()

	log.Printf("Staring web server on port %s", *addr)
	err := http.ListenAndServe(*addr, mux)
	log.Fatal(err)
}
