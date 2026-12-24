# CyberShield-X architecture

```text
Synthetic dataset / user CSV
            |
            v
    Schema validation
            |
            v
      Feature matrix
        /       \
       v         v
 Random Forest  Isolation Forest
       \         /
        v       v
      Risk prioritization
             |
             v
   Streamlit investigation UI
             |
             v
        CSV export
```

The application is a local educational analytics prototype. It does not ingest live packets, run agents on endpoints, or automatically respond to incidents.
