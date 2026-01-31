Smart Medicine Locator
Overview:

Smart Medicine Locator is a full-stack healthcare application that helps users find medicines from nearby pharmacies in a reliable and data-driven way. The system focuses on real-world constraints such as availability, distance, price, and safety, instead of just theoretical search results. It is built with a production-style architecture using the MERN stack, supported by separate ML and chatbot services.

The project emphasizes accuracy, transparency, and responsible use of AI by relying on verified datasets rather than uncontrolled language model outputs.

Problem Statement:

In real life, finding a required medicine is often frustrating and unreliable. Users usually do not know which nearby pharmacy actually has the medicine in stock. Even if a pharmacy is close, it may be expensive or have very limited quantity. When a medicine is unavailable, users are left without guidance on safe alternatives. Additionally, many medical chatbots provide unverified or hallucinated information, which is risky for healthcare use.

There is a need for a system that is location-aware, dataset-backed, explainable in its decisions, and safe for medical use.

Solution Overview:

Smart Medicine Locator addresses these issues by combining location-based search, structured medical datasets, rule-based logic, and machine learning. Users search for medicines using location inputs such as area or pincode. The backend computes nearby pharmacies, filters those with the medicine in stock, and ranks results using clear interaction-based rules.

If a medicine is unavailable, the system suggests alternative medicines using ML-based similarity techniques. Users can also check whether two medicines can be taken together using dataset-driven interaction checks. A separate dataset-aware chatbot answers medicine-related questions strictly from verified local data, ensuring safety and reliability.

Core Features
Feature 1: Medicine Availability Search

This is the core feature of the system. The user enters a medicine name along with location details such as area or pincode. The backend converts the location into latitude and longitude using geocoding, calculates the distance to nearby pharmacies, and filters pharmacies that have the requested medicine in stock. The system then sorts the results by distance and returns the top five nearest pharmacies along with medicine price, available quantity, and distance.

This feature is fully implemented end-to-end using the MERN stack and demonstrates complete frontend–backend integration.

Feature 2: Distance-Aware Pharmacy Ranking

This feature improves result quality beyond simple nearest-pharmacy logic. Pharmacies are ranked using an interaction between distance, price, and available stock. Instead of relying on machine learning, a rule-based scoring formula is used to keep the ranking transparent, explainable, and predictable. This approach reflects real-world decision making where the closest option is not always the best.

This feature is designed to be easily extendable in the future.

Feature 3: Alternative Medicine Recommendation

When a requested medicine is not available in nearby pharmacies, the system suggests alternative medicines. This is implemented using machine learning techniques such as TF-IDF vectorization and cosine similarity to identify medicines with similar names or properties. The recommendation logic is built as a separate ML service and can later be extended to include composition-based similarity for more accurate suggestions.

Feature 4: Medicine–Medicine Interaction Checker

This feature allows users to enter two medicines and check whether they can be taken together. The interaction result is generated strictly from structured datasets containing known interaction information. The system does not generate medical advice or hallucinated explanations and only reports what is present in the dataset, making it safer for real-world use.

Feature 5: Dataset-Aware Medical Chatbot

The chatbot is a dataset-aware medical assistant built as a separate FastAPI service. It uses structured medicine datasets and a FAISS vector store for retrieval. For each query, the chatbot first attempts exact lookup and intent-based responses. If that fails, it falls back to semantic search. A local LLM is used only for language generation, not for medical knowledge. The chatbot is offline-first, privacy-safe, and designed to minimize hallucinations.

System Architecture:

The system is designed as a multi-service architecture with clear separation of responsibilities. The main backend is built using Node.js and Express and handles medicine search, pharmacy filtering, distance calculation, and ranking logic. MongoDB is used to store pharmacy and medicine data seeded from structured CSV datasets.

Machine learning features such as alternative medicine recommendation are implemented as a separate service to keep the core backend lightweight and modular. The medical chatbot is also implemented as an independent FastAPI service, allowing it to scale and evolve separately from the main application. The frontend is a React application that communicates with all backend services through well-defined APIs.

This architecture ensures maintainability, scalability, and realistic production-style design.

How the System Works (End-to-End Flow):

The user starts by entering a medicine name and location details in the frontend interface. The frontend sends this request to the backend API. The backend converts the location into latitude and longitude, calculates distances to nearby pharmacies, filters pharmacies that have the medicine in stock, and ranks them using rule-based logic.

The processed results are returned to the frontend and displayed as cards showing pharmacy details, price, stock, and distance. If the medicine is unavailable, the backend triggers the alternative medicine recommendation service. Users can also check medicine–medicine interactions through a dedicated endpoint. For general medicine-related questions, the chatbot service retrieves relevant data from local datasets and generates a grounded response.

Tech Stack:

Frontend is built using React with a clean component-based structure and form validation. Backend is implemented using Node.js and Express following a controller–service–model architecture. MongoDB is used as the primary database for storing pharmacy and medicine data. Machine learning services are built using Python and FastAPI. FAISS is used for vector-based similarity search in the chatbot service. A local LLM is used only for response generation, not as a source of medical knowledge.

Data Sources and Dataset Design:

The system uses structured medicine and pharmacy datasets seeded from CSV files. Each pharmacy is populated with realistic medicine inventories, including common medicines to ensure reliable testing and behavior. Medicine records include fields such as name, usage, dosage, side effects, warnings, composition, and interaction data. All AI-driven features rely strictly on these datasets as the source of truth.

Backend Design:

The backend follows a clear separation of concerns. Controllers handle request validation and responses, services contain business logic such as distance calculation and ranking, and models define database schemas. Location data is converted to coordinates using geocoding, and distance is computed before filtering and ranking pharmacies. APIs are designed to be deterministic and explainable.

Frontend Design:

The frontend React application is built from scratch with unnecessary boilerplate removed. It uses a simple and clean UI with card-based result display. Forms include proper validation and error handling. The frontend communicates with the backend using fetch and displays live results, proving full integration between the frontend and backend services.

Chatbot Service Architecture:

The medical chatbot is implemented as a separate FastAPI service and is not coupled with the main backend. It uses structured medicine datasets as its primary source of truth. During data ingestion, datasets are cleaned, embedded, and stored in a FAISS vector index. For each user query, the chatbot first attempts an exact medicine lookup and intent-based response. If this fails, it performs semantic search using FAISS and generates a response strictly from the retrieved data. The language model is used only for formatting and explanation, not for medical knowledge.

Demo and Walkthrough:

Due to deployment limitations of certain local components, the project is demonstrated through a complete video walkthrough. The video shows the application running locally, explains the system architecture, walks through the codebase, and demonstrates all major features in action. The demo video link is provided to validate functionality and design decisions.

Running the Project Locally:

The project is organized into multiple services. The backend server runs using Node.js. The frontend runs as a React application. Machine learning services and the chatbot run as separate FastAPI applications using Uvicorn. Each service can be started independently, allowing flexible development and testing.

Project Status and Roadmap:

Feature 1 is fully implemented end-to-end. Feature 2 is designed and partially integrated. Feature 3 and Feature 4 are planned ML-based extensions. Feature 5 is implemented as a standalone chatbot service. The roadmap focuses on improving recommendation accuracy, expanding interaction datasets, and enhancing system performance.

Limitations:

The system relies on the completeness of the underlying datasets. Medicine recommendations and interaction checks are limited to available data. The current ranking logic is rule-based and may not capture all real-world preferences. Deployment of all services together requires additional infrastructure work.

Future Improvements:

Future work includes composition-based medicine similarity, expanded interaction datasets, smarter ranking strategies, improved UI, and full production deployment with monitoring and scalability.



ml -> uvicorn app:app --reload
backend -> node index.js
frontend -> npm start
chatbot-service -> uvicorn app.main:app --reload --port 8001
ml(chatbot) -> uvicorn chat_app:app --reload --port 8000



