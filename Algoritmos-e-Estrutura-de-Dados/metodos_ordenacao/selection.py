def selection_sort(lista):
    n = len(lista)
    minimo_indx = 0
    for j in range(n-1):
        for i in range(j, n):
            if lista[minimo_indx] > lista[i]:
                minimo_indx = i
        if lista[j] > lista[minimo_indx]:
            lista[j], lista[minimo_indx] = lista[minimo_indx], lista[j]
