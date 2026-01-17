from django.shortcuts import render
from .season import load_season

def dashboard(request):
    year = int(request.GET.get('year', 2024))
    driver = request.GET.get('driver', 'HAM')

    data = load_season(year, driver)

    return render(request, 'momentum/dashboard.html', {
        'year': year,
        'driver': driver,
        'data': data
    })