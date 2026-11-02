from rest_framework import serializers

from .models import Machine, Manual, QuestionHistory, SourceReference


class MachineSerializer(serializers.ModelSerializer):
    class Meta:
        model = Machine
        fields = ("machine_id", "model", "name")


class ManualUploadSerializer(serializers.ModelSerializer):
    machine_id = serializers.SlugRelatedField(
        source="machine",
        slug_field="machine_id",
        queryset=Machine.objects.all(),
    )

    class Meta:
        model = Manual
        fields = (
            "machine_id",
            "document_id",
            "revision",
            "file",
            "index_status",
        )
        read_only_fields = ("index_status",)


class SourceReferenceSerializer(serializers.ModelSerializer):
    document_id = serializers.CharField(source="manual.document_id", read_only=True)
    document_name = serializers.CharField(source="manual.file.name", read_only=True)

    class Meta:
        model = SourceReference
        fields = (
            "document_id",
            "document_name",
            "revision",
            "page_number",
            "supporting_passage",
            "source_url",
        )


class QuestionHistorySerializer(serializers.ModelSerializer):
    machine_id = serializers.CharField(source="machine.machine_id", read_only=True)
    sources = SourceReferenceSerializer(many=True, read_only=True)

    class Meta:
        model = QuestionHistory
        fields = (
            "id",
            "machine_id",
            "question",
            "answer",
            "status",
            "created_at",
            "sources",
        )