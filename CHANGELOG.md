# Changelog

## v1.0.0 (2026-12-17)
- First release.
- Listens to ConvertFlow's `cfSubmit` event and pushes one `convertflow_form_submit` event with form_id, form_name and page_path.
- Run-once guard, junk event check, one push per campaign per page view.
