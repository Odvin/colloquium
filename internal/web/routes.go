package web

import "net/http"

func Routes() http.Handler {
	mux := http.NewServeMux()

	mux.HandleFunc("GET /", serveHome)
	//mux.HandleFunc("GET /ws", handlers.WsEndpoint)

	//fileServer := http.FileServer(http.Dir("./ui/static/"))
	//mux.Handle("GET /static/", http.StripPrefix("/static", fileServer))

	return mux
}
